import { Router } from "express";
import { body } from "express-validator";
import { login, register, verifyOtp, resendOtp, getCaptcha } from "../controllers/auth.controller.js";

const router = Router();

// Get captcha
router.get("/captcha", getCaptcha);

// Register
router.post(
  "/register",
  [
    body("username").isString().trim().notEmpty(),
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 6 }),
    body("firstName").notEmpty(),
    body("lastName").notEmpty(),
  ],
  register
);

// Login
router.post("/login", login);

// OTP verify
router.post("/verify-otp", [body("email").isEmail(), body("otp").isLength({ min: 4, max: 8 })], verifyOtp);

// Resend OTP
router.post("/resend-otp", [body("email").isEmail()], resendOtp);

export default router;
