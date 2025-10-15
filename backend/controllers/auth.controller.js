import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import User from "../models/User.js";
import Role from "../models/Role.js";
import UserBankDetail from "../models/UserBankDetail.js";
import { sendMail } from "../utils/email.js";
import svgCaptcha from "svg-captcha";

// JWT token generator
const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Generate 6-digit OTPz
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Temporary captcha store (captchaId => text)
const captchaStore = new Map();

// Generate captcha
export const getCaptcha = (req, res) => {
  const captcha = svgCaptcha.create({ size: 5, noise: 3, color: true, background: "#f2f2f2" });
  const captchaId = Date.now().toString();
  captchaStore.set(captchaId, captcha.text.toLowerCase());
  // expire after 3 minutes
  setTimeout(() => captchaStore.delete(captchaId), 3 * 60 * 1000);
  res.json({ captchaId, image: captcha.data });
};

// Verify captcha helper
function verifyCaptcha(captchaId, input) {
  const expected = captchaStore.get(captchaId);
  if (!expected) return false;
  const ok = expected === input.toLowerCase();
  captchaStore.delete(captchaId);
  return ok;
}

// Send OTP email
async function issueOtpForUser(user) {
  const otp = generateOtp();
  const hash = await bcrypt.hash(otp, 10);
  const expires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

  user.otpCodeHash = hash;
  user.otpExpiresAt = expires;
  user.otpAttempts = 0;
  user.otpLastSentAt = new Date();
  await user.save();

  const appName = process.env.APP_NAME || "App";
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6">
      <h2>${appName} - Your Verification Code</h2>
      <p>Your one-time password (OTP) is:</p>
      <p style="font-size:28px;font-weight:bold;letter-spacing:3px">${otp}</p>
      <p>This code will expire in 10 minutes.</p>
    </div>
  `;
  await sendMail({
    to: user.email,
    subject: `${appName} - Verify your email`,
    text: `Your OTP is ${otp}. It expires in 10 minutes.`,
    html,
  });
}

// Register user (Step 1)
export const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { username, email, password, firstName, lastName, phone, role, bank, captchaId, captchaText } = req.body;

  if (!verifyCaptcha(captchaId, captchaText))
    return res.status(400).json({ message: "Captcha invalid or expired" });

  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) {
    if (!exists.isVerified) {
      const now = Date.now();
      const last = exists.otpLastSentAt ? exists.otpLastSentAt.getTime() : 0;
      if (now - last < 60 * 1000) return res.status(429).json({ message: "Wait a minute before requesting new OTP" });
      await issueOtpForUser(exists);
      return res.status(200).json({ message: "OTP re-sent. Please verify to complete registration." });
    }
    return res.status(400).json({ message: "User already exists" });
  }

  const userRole = await Role.findOne({ name: role || "buyer" });
  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    email,
    password: hash,
    firstName,
    lastName,
    phone,
    role: userRole._id,
    isVerified: false,
  });

  if (bank?.accountNumber) {
    await UserBankDetail.create({
      user: user._id,
      accountNumber: bank.accountNumber,
      ifscCode: bank.ifscCode,
      bankName: bank.bankName,
      upiId: bank.upiId,
    });
  }

  await issueOtpForUser(user);
  return res.status(201).json({ message: "OTP sent to your email. Please verify to activate your account." });
};

// Verify OTP
export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ message: "Email and OTP required" });

  const user = await User.findOne({ email }).populate("role");
  if (!user) return res.status(400).json({ message: "Invalid request" });

  if (!user.otpCodeHash || !user.otpExpiresAt) return res.status(400).json({ message: "No OTP pending" });
  if (user.otpExpiresAt.getTime() < Date.now()) return res.status(400).json({ message: "OTP expired" });
  if (user.otpAttempts >= 5) return res.status(429).json({ message: "Too many attempts" });

  const ok = await bcrypt.compare(otp, user.otpCodeHash);
  user.otpAttempts = (user.otpAttempts || 0) + 1;

  if (!ok) {
    await user.save();
    return res.status(400).json({ message: "Invalid OTP" });
  }

  user.isVerified = true;
  user.otpCodeHash = undefined;
  user.otpExpiresAt = undefined;
  user.otpAttempts = 0;
  await user.save();

  const token = signToken(user);
  return res.json({ message: "Email verified successfully", token, user });
};

// Resend OTP
export const resendOtp = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User not found" });
  if (user.isVerified) return res.status(400).json({ message: "User already verified" });

  const now = Date.now();
  const last = user.otpLastSentAt ? user.otpLastSentAt.getTime() : 0;
  if (now - last < 60 * 1000) return res.status(429).json({ message: "Wait a minute before requesting new OTP" });

  await issueOtpForUser(user);
  return res.json({ message: "OTP re-sent to your email" });
};

// Login
export const login = async (req, res) => {
  const { emailOrUsername, password } = req.body;

  const user = await User.findOne({ $or: [{ email: emailOrUsername }, { username: emailOrUsername }] }).populate("role");
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });

  const token = signToken(user);
  res.json({ token, user });
};
