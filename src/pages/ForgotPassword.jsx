import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch(
        "https://online-resume-builder-backend.onrender.com/api/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send reset link.");
      }

      setSuccess(true);
    } catch (error) {
      setError(error.message || "Something went wrong!");
    }
  };


  return (
    <div className="forgot-page">
      <div className="forgot-container">

        <div className="forgot-left">
          <div className="forgot-brand">
            Resume<span>Craft</span>
          </div>

          <div className="forgot-left-content">
            <h1>Forgot Your Password?</h1>

            <p>
              Don't worry! It happens. Enter your registered
              email address and we'll help you reset your password.
            </p>

            <div className="forgot-features">
              <span>✦ Secure Account Recovery</span>
              <span>✦ Easy Password Reset</span>
              <span>✦ Get Back to Building Your Resume</span>
            </div>
          </div>
        </div>

        <div className="forgot-right">

          <div className="forgot-icon">🔐</div>

          <h2>Reset Password</h2>

          <p className="forgot-subtitle">
            Enter your email address to receive a password reset link.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Email Address</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
            />

            {error && (
              <p className="forgot-error">{error}</p>
            )}

            {success && (
              <p className="forgot-success">
                Password reset link sent successfully!
              </p>
            )}

            <button type="submit" className="forgot-submit-btn">
              Send Reset Link →
            </button>

          </form>

          <div className="back-login">
            <Link to="/login">← Back to Login</Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;