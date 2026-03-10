import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <section className="hero-section">
        <div className="hero-text">
          <span className="hero-badge">Premium Salon Experience</span>
          <h2 className="hero-title">Book your perfect salon appointment with ease</h2>
          <p className="hero-description">
            Explore exclusive services for men and women, manage your bookings, and enjoy a modern salon dashboard experience.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => navigate("/services?category=men")}>
              Explore Men Services
            </button>
            <button className="btn btn-secondary" onClick={() => navigate("/services?category=women")}>
              Explore Women Services
            </button>
          </div>
        </div>

        <div className="hero-card">
          <h3>Why choose us?</h3>
          <ul className="feature-list">
            <li>Easy online appointment booking</li>
            <li>Beauty and grooming services</li>
            <li>Edit and manage appointments</li>
            <li>Admin dashboard for salon control</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Home;