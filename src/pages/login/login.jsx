import React, { useState } from "react";
import "./Login.css"; // CSS faylni chaqiramiz
import { Navigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.toLowerCase().trim("") == "admin" && password == 12345) {
      localStorage.setItem("token", "1234@@admin");
      window.location.href = "/home";
    } else {
      alert("login yo parol xato");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <h2 className="login-title">Welcome Back</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="login-input"
          required
        />

        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="show-btn"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button onClick={handleLogin} type="submit" className="login-btn">
          Log In
        </button>
      </form>
    </div>
  );
};

export default Login;
