import React from 'react'
import './Navbar.css'

export default function Navbar() {
  return (
    <>
      <nav className="navbar container">
        <div className="leftSide">
            <div className="logo"><i className="fa-brands fa-github"></i></div>
            <div className="logoText">GitHub</div>
        </div>
        <div className="rightSide">
            <ul>
                <li className="navItems nav-line">Home</li>
                <li className="navItems nav-line">Features</li>
                <li className="navItems nav-line">Pricing</li>
                <li className="navItems navDnld">SignUp</li>
            </ul>
        </div>
      </nav>
    </>
  )
}