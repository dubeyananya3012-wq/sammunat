import React, { useState } from 'react';
import { MapPin, Mail, Phone, Linkedin, Twitter, ArrowRight, CheckCircle } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.phone && formData.service) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', service: '' });
      }, 3000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-bg-effect"></div>

      <div className="contact-container">
        <div className="contact-content">
          {/* Left Content */}
          <div className="contact-left">
            <div className="contact-header">
              <h2>Get In Touch</h2>
              <div className="contact-underline"></div>
            </div>
            
            <p className="contact-description">
              Ready to transform your business with cutting-edge technology? Let's discuss how we can help you achieve your strategic goals.
            </p>

            {/* Contact Info */}
            <div className="contact-info">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="contact-info-label">Headquarters</div>
                  <div className="contact-info-value">Bangalore, India</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value">contact@sammunat.com</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="contact-info-label">Website</div>
                  <a href="http://sammunat.com" className="contact-info-link">sammunat.com</a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-social">
              <a href="#" className="https://www.linkedin.com/newsletters/sammunat-llc-7314962798629830657/">
                <Linkedin size={20} />
              </a>
              <a href="#" className="contact-social-link">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Right Content - Contact Form */}
          <div className="contact-right">
            <div className="contact-form-wrapper">
              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success-icon">
                    <CheckCircle size={40} />
                  </div>
                  <h3>Thank You!</h3>
                  <p>We'll get back to you shortly.</p>
                </div>
              ) : (
                <div className="contact-form">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Select Service</option>
                      <option value="software">Software Development</option>
                      <option value="mobile">Mobile App Development</option>
                      <option value="cloud">Cloud Solutions</option>
                      <option value="web">Web Development</option>
                    </select>
                  </div>
                  <button onClick={handleSubmit} className="form-submit">
                    <span>Send Message</span>
                    <ArrowRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}