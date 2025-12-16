import React from 'react';
import './Stats.css';

export default function Stats() {
  const stats = [
    { number: "1398+", label: "Clients Served" },
    { number: "50+", label: "Team Members" },
    { number: "3", label: "Global Locations" },
    { number: "100+", label: "Projects Delivered" }
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}