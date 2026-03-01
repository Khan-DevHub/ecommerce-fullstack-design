import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="page-center">
      <div className="login-box">
        <h2 className="login-title">Login</h2>

        <input type="email" placeholder="Email" className="login-input" />
        <input type="password" placeholder="Password" className="login-input" />

        <button className="btn login-btn">Login</button>

        <p className="login-text">
          Don’t have an account?{" "}
          <Link to="/signup" className="signup-link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
