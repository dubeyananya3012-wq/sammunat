import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">S</div>
              <span className="footer-logo-text">Sammunat LLC</span>
            </div>
            <p className="footer-description">
              A USA multinational IT company specializing in digital excellence and innovation.
            </p>
          </div>
          
          {/* Company Links */}
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Team</a></li>
            </ul>
          </div>
          
          {/* Services Links */}
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Software Development</a></li>
              <li><a href="#">Mobile Apps</a></li>
              <li><a href="#">Cloud Solutions</a></li>
              <li><a href="#">Web Development</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li>Bangalore, India</li>
              <li>contact@sammunat.com</li>
              <li><a href="http://sammunat.com" className="footer-link-highlight">sammunat.com</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; 2025 Sammunat LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}