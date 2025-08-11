import React from "react";
import "./Signup.css";
import { Link } from 'react-router-dom'

const Signup = () => {
  return (
    <div className="signup-container">
      <div className="signup-box">
        <div className="signup-right">
          <img
            src="/signup.png"
            alt="Picture"
            className="signup-illustration"
          />
        </div>
        <div className="signup-left">
          <h2>
            Create GitHub<span className="github-logo-text"><i className="fa-brands fa-github"></i></span><br />
            Account to Continue
          </h2>

          <form className="signup-form">
            <div className="input-group">
              <i className="fa-regular fa-user input-icon"></i>
              <input type="text" placeholder="Username" required/>
            </div>
            <div className="input-group">
              <i className="fa-regular fa-envelope input-icon"></i>
              <input type="email" placeholder="Email Address" required/>
            </div>

            <div className="input-group">
              <i className="fa-solid fa-lock input-icon"></i>
              <input type="password" placeholder="Password" required />
            </div>

            <label className="checkbox-container">
              <input type="checkbox" defaultChecked required/>
              I agree to the terms of service
            </label>

            <Link to={'/'} className="signup-create-btn">Create Account</Link>
          </form>

          <p className="signup-link">
            Already have an account on GitHub? <Link to={'/login'}>Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
