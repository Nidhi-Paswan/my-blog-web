// src/components/Navbar.js
import React, { Component } from 'react';
import './Navbar.css'; // Link CSS file

class Navbar extends Component {
  render() {
    return (
      <nav className="custom-navbar">
        <div className="container">
          <a className="brand" href="#">
            <img src="/images/logo.png" alt="TheDayLog" width={100} height={50} />
          </a>
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">My Blog</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </nav>
    );
  }
}

export default Navbar;
