import React from 'react';
import { ChevronRight, MapPin, Sparkles } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-effects">
        <div className="hero-bg-circle hero-bg-left"></div>
        <div className="hero-bg-circle hero-bg-right"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          {/* Left Content */}
          <div className="hero-left">
            {/* Badge */}
            <div className="hero-badge">
              <Sparkles className="hero-badge-icon" size={16} />
              <span>USA Multinational IT Company</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="hero-title">
              Crafting
              <span className="hero-title-gradient">Digital Excellence</span>
            </h1>
            
            {/* Description */}
            <p className="hero-description">
              A multinational IT powerhouse specializing in innovative digital products & services across USA, UAE & India. Engineering tomorrow's solutions today.
            </p>
            
            {/* CTA Buttons */}
            <div className="hero-buttons">
              <a href="#services" className="hero-btn-primary">
                <span>Explore Services</span>
                <ChevronRight size={20} />
              </a>
              <a href="#contact" className="hero-btn-secondary">
                Get In Touch
              </a>
            </div>

            {/* Location */}
            <div className="hero-location">
              <MapPin size={16} />
              <span>Bangalore, India • UAE • USA</span>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hero-right">
            <div className="hero-card">
              <div className="hero-card-content">
                <div className="hero-card-grid"></div>
                <div className="hero-card-center">
                  <div className="hero-logo">S</div>
                  <div className="hero-stats">
                    <h3>1398+ Clients</h3>
                    <p>Trusted Worldwide</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}