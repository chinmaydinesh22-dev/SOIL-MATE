import React, { useState } from "react";
import "./login.css";
import { FaUser, FaLock } from "react-icons/fa"; // Font Awesome Icons

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleClick = async (e) => {
    window.location.assign("/Soil");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* SOIL MATE Logo */}
        <h1 className="app-title">🌱 SMART AGRICULTURE</h1>
        <h4 className="login-subtitle">Grow with Precision</h4>

        {/* Email / Username Input */}
        <div className="input-container">
          <FaUser className="input-icon" />
          <input
            type="text"
            placeholder="Email / Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password Input */}
        <div className="input-container">
          <FaLock className="input-icon" />
          <input
            type={!showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <i
            className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}
            onClick={togglePasswordVisibility}
            style={{ cursor: "pointer" }}
          ></i>
        </div>

        {/* Forgot Password */}
        <div className="forgot-password">
          <a href onClick={() => alert("Forgot Password functionality coming soon!")}>
            Forgot Password?
          </a>
        </div>

        {/* Login Button */}
        <button className="login-button" onClick={handleClick}>
          Login
        </button>
      </div>
    </div>
  );
}
