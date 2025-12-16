import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navigation.css';

export default function Navigation({ scrolled }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-content">
          {/* Logo */}
          <div className="nav-logo">
            <div className="logo-icon">S</div>
            <span className="logo-text">
              Samm<span className="logo-highlight">unat</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="nav-menu-desktop">
            <a href="#home" className="nav-link">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-btn">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="nav-menu-toggle"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="nav-menu-mobile">
          <a href="#home" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#services" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#about" className="nav-link-mobile" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#contact" className="nav-link-mobile highlight" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}