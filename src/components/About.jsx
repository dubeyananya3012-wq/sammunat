import React from 'react';
import { Users, Briefcase, CheckCircle2 } from 'lucide-react';
import './About.css';

export default function About() {
  const reasons = [
    "Global presence with operations across three continents",
    "Proven track record with 1398+ successful client engagements",
    "Expert team specializing in cutting-edge technologies",
    "Focus on long-term partnerships and customer success"
  ];

  return (
    <section id="about" className="about">
      <div className="about-bg-effect"></div>

      <div className="about-container">
        <div className="about-content">
          {/* Left Content */}
          <div className="about-left">
            <div className="about-header">
              <h2>About Sammunat LLC</h2>
              <div className="about-underline"></div>
            </div>
            
            <div className="about-text">
              <p>
                We're a USA multinational IT company specializing in innovative digital products and services. With a commanding presence across USA, UAE, and India, we deliver global expertise combined with local market insights.
              </p>
              <p>
                Our mission is to architect project-specific solutions backed by unparalleled technical expertise and an unwavering commitment to forging long-term partnerships. Since 2025, we've been empowering businesses to transform through technology.
              </p>
            </div>

            {/* Company Info */}
            <div className="about-info">
              <div className="about-info-item">
                <div className="about-info-icon">
                  <Users size={24} />
                </div>
                <div className="about-info-text">
                  <div className="about-info-label">Team Size</div>
                  <div className="about-info-value">11-50 Employees</div>
                </div>
              </div>
              <div className="about-info-item">
                <div className="about-info-icon">
                  <Briefcase size={24} />
                </div>
                <div className="about-info-text">
                  <div className="about-info-label">Industry</div>
                  <div className="about-info-value">IT/Technology</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Why Choose Us */}
          <div className="about-right">
            <div className="about-card">
              <h3>Why Choose Us?</h3>
              <ul className="about-reasons">
                {reasons.map((reason, index) => (
                  <li key={index}>
                    <div className="about-check">
                      <CheckCircle2 size={14} />
                    </div>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}