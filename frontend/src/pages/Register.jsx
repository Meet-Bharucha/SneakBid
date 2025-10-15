'use client'
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

export default function Register() {
  const { register, verifyOtp, resendOtp } = useContext(AuthContext);
  const nav = useNavigate();

  const [form, setForm] = useState({
    username: "", email: "", password: "", firstName: "", lastName: "", phone: "",
    role: "buyer", bank: { accountNumber: "", ifscCode: "", bankName: "", upiId: "" }, otp: "",
    captchaText: "", captchaId: ""
  });
  const [captcha, setCaptcha] = useState({ image: "", captchaId: "" });
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadCaptcha = async () => {
    const { data } = await api.get("/auth/captcha");
    setCaptcha(data);
    setForm(prev => ({ ...prev, captchaText: "", captchaId: data.captchaId }));
  };

  useEffect(() => { loadCaptcha() }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("bank.")) {
      const key = name.split(".")[1];
      setForm(f => ({ ...f, bank: { ...f.bank, [key]: value } }));
    } else setForm(f => ({ ...f, [name]: value }));
  };

  const onRegisterSubmit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const payload = {
        username: form.username,
        email: form.email,
        password: form.password,
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        role: form.role,
        ...(form.role === "seller" ? { bank: form.bank } : {}),
        captchaId: captcha.captchaId,
        captchaText: form.captchaText
      };
      await register(payload);
      setStep(2);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to send OTP");
    } finally { setLoading(false); }
  };

  const onOtpSubmit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      await verifyOtp({ email: form.email, otp: form.otp });
      nav("/"); // success
    } catch (err) {
      setError(err?.response?.data?.message || "OTP verification failed");
    } finally { setLoading(false); }
  };

  const handleResendOtp = async () => {
    setError(""); setLoading(true);
    try {
      await resendOtp(form.email);
      alert("OTP re-sent");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to resend OTP");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-lg mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">Create Account</h1>

      {step === 1 && (
        <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={onRegisterSubmit}>
          <input className="input" name="username" placeholder="Username" onChange={onChange} required />
          <input className="input" name="email" type="email" placeholder="Email" onChange={onChange} required />
          <input className="input" type="password" name="password" placeholder="Password" onChange={onChange} required />
          <input className="input" name="phone" placeholder="Phone" onChange={onChange} />
          <input className="input" name="firstName" placeholder="First Name" onChange={onChange} />
          <input className="input" name="lastName" placeholder="Last Name" onChange={onChange} />

          <div className="md:col-span-2">
            <label className="block font-semibold mb-1">Role</label>
            <select className="input w-full" name="role" value={form.role} onChange={onChange}>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          </div>

          {form.role === "seller" && (
            <div className="md:col-span-2">
              <h2 className="font-semibold mb-2">Bank Details</h2>
              <input className="input" name="bank.accountNumber" placeholder="Account Number" onChange={onChange} required />
              <input className="input" name="bank.ifscCode" placeholder="IFSC Code" onChange={onChange} required />
              <input className="input" name="bank.bankName" placeholder="Bank Name" onChange={onChange} required />
              <input className="input" name="bank.upiId" placeholder="UPI ID" onChange={onChange} />
            </div>
          )}

          {/* CAPTCHA */}
          <div className="md:col-span-2 mt-2">
            <div dangerouslySetInnerHTML={{ __html: captcha.image }} />
            <input className="input mt-1" name="captchaText" placeholder="Enter CAPTCHA" value={form.captchaText} onChange={onChange} required />
            <button type="button" onClick={loadCaptcha} className="btn mt-1">Refresh CAPTCHA</button>
          </div>

          {error && <p className="text-red-500 md:col-span-2">{error}</p>}
          <button className="btn md:col-span-2">{loading ? "Sending OTP..." : "Send OTP"}</button>
        </form>
      )}

      {step === 2 && (
        <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={onOtpSubmit}>
          <input className="input md:col-span-2" name="otp" placeholder="Enter OTP" value={form.otp} onChange={onChange} required />
          {error && <p className="text-red-500 md:col-span-2">{error}</p>}
          <button className="btn md:col-span-2">{loading ? "Verifying..." : "Verify OTP"}</button>
          <button type="button" className="btn md:col-span-2 mt-2" onClick={handleResendOtp}>{loading ? "Sending..." : "Resend OTP"}</button>
        </form>
      )}
    </div>
  )
}
