"use client";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1); // 1: enter WhatsApp, 2: OTP + new password
  const [whatsapp, setWhatsapp] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ whatsapp }),
    });
    const data = await res.json();
    if (data.success) {
      setMessage("OTP sent to your WhatsApp number!");
      setStep(2);
    } else {
      setMessage(data.error || "Something went wrong");
    }
  };

  // Step 2: Verify OTP and reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ whatsapp, otp, newPassword }),
    });
    const data = await res.json();
    if (data.success) {
      setMessage("Password reset successfully! You can now login.");
      setStep(1);
      setWhatsapp("");
      setOtp("");
      setNewPassword("");
    } else {
      setMessage(data.error || "Something went wrong");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Forgot Password</h2>

      {step === 1 && (
        <form onSubmit={handleSendOtp}>
          <div className="mb-3">
            <label className="form-label">WhatsApp Number</label>
            <input
              type="text"
              className="form-control"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Enter your WhatsApp number"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Send OTP
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleResetPassword}>
          <div className="mb-3">
            <label className="form-label">OTP</label>
            <input
              type="text"
              className="form-control"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="form-control"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
            />
          </div>
          <button type="submit" className="btn btn-success">
            Reset Password
          </button>
        </form>
      )}

      {message && (
        <div className="alert alert-info mt-3" role="alert">
          {message}
        </div>
      )}
    </div>
  );
}
