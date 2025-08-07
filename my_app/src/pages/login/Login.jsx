import React from "react";
import "./Login.css";
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <h2>
            Sign in to GitHub<span className="github-logo-text"><i className="fa-brands fa-github"></i></span><br />
            to continue to kickflow
          </h2>

          <form className="login-form">
            <div className="input-group">
              <i className="fa-regular fa-user input-icon"></i>
              <input type="text" placeholder="Username or email address" required />
            </div>

            <div className="input-group">
              <i className="fa-solid fa-lock input-icon"></i>
              <input type="password" placeholder="Password" required/>
            </div>

            <label className="checkbox-container">
              <input type="checkbox" defaultChecked required/>
              I agree to the terms of service
            </label>

            <Link to={'/signup'} className="create-btn">Login In</Link>
          </form>

          <p className="login-link">
            Don't have an account on GitHub? <Link to={'/signup'}>Create Account</Link>
          </p>
        </div>

        <div className="login-right">
          <img
            src="/login.png"
            alt="Picture"
            className="login-illustration"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
