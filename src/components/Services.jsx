import React from 'react';
import { Code, Smartphone, Cloud, Globe, ArrowUpRight } from 'lucide-react';
import './Services.css';

export default function Services() {
  const services = [
    {
      icon: <Code size={32} />,
      title: "Custom Software Development",
      description: "Tailored digital solutions built with cutting-edge technologies to meet your unique business requirements."
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications delivering exceptional user experiences across devices."
    },
    {
      icon: <Cloud size={32} />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services powering your complete digital transformation."
    },
    {
      icon: <Globe size={32} />,
      title: "Web Development",
      description: "Modern, responsive web platforms and applications driving meaningful engagement and growth."
    }
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        {/* Section Header */}
        <div className="services-header">
          <h2>Our Services</h2>
          <p>Comprehensive digital solutions engineered to transform your business</p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              {/* Icon */}
              <div className="service-icon">
                {service.icon}
              </div>
              
              {/* Content */}
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              
              {/* Learn More Link */}
              <div className="service-link">
                <span>Learn More</span>
                <ArrowUpRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}