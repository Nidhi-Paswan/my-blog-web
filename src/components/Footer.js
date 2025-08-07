// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <div className="container">
        <p>&copy; 2025 TheDayLog. All rights reserved.</p>
        <p>
          <a href="#" className="text-white text-decoration-none">Privacy Policy</a> | 
          <a href="#" className="text-white text-decoration-none ms-2">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
