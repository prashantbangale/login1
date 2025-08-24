import React from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css"; // Import external CSS file

const ForgotPassword = () => {
  return (
    <div className="container">
      <div className="card">
        <h2>Forgot Password?</h2>
        <p>No worries! Enter your username and we’ll send a reset link.</p>

        {/* Input Field */}
        <input type="text" placeholder="Enter your Username" className="input-box" />

        {/* Button */}
        <button className="btn">Send Reset Link</button>

        {/* Back to login */}
        <Link to="/" className="back-link">←  Back to Login</Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
