import React from "react";
import "./ErrorPage.css";
import { Link } from 'react-router-dom'

const ErrorPage = () => {
  return (
    <div className="error-container">
        <h1 className="error-text">ERROR 404 PAGE NOT FOUND</h1>
        <Link to={'/'} className="error-button">Go To Home Page</Link>
    </div>
  );
};

export default ErrorPage;
