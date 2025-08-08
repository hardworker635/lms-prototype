import React from 'react';
import "./Navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-title">Library Management System</div>
      <ul className="navbar-links">
        <li className="navbar-link">
          <a href="/login">Login</a>
        </li>
        <li className="navbar-link">
          <a href="/signup">Sign Up</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
