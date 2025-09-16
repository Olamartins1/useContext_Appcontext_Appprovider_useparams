import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/signup.css";
const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    userName: "",
    password: "",
  });
  const [email, setEmail] = useState("");
  console.log(email);
  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Create an Account</h2>
        <form className="signup-form">
          <div className="input-group">
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="input-field"
            />
          </div>
          <div className="input-group">
            <label htmlFor="username" className="sr-only">
              Username
            </label>
            <input
              type="text"
              id="username"
              value={formData.userName}
              // onChange={(e)=>}
              placeholder="Username"
              className="input-field"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={formData.password}
              placeholder="Password"
              className="input-field"
            />
          </div>
          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>
        <div className="signup-footer">
          <p className="footer-text">
            Already have an account?{" "}
            <NavLink to="/login" className="login-link">
              Log in
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
