import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { menServices, womenServices } from "../data/servicesData";

function Services() {
  const location = useLocation();
  const [category, setCategory] = useState("men");
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const selectedCategory = params.get("category") || "men";
    setCategory(selectedCategory);
  }, [location.search]);

  useEffect(() => {
    if (category === "men") {
      setServices(menServices);
    } else {
      setServices(womenServices);
    }
  }, [category]);

  return (
    <div className="container">
      <section className="page-header">
        <h2>Our Salon Services</h2>
        <p>Select a category and choose the service you want to book.</p>
      </section>

      <div className="tab-buttons">
        <button
          className={category === "men" ? "tab-btn active-blue" : "tab-btn"}
          onClick={() => {
            setCategory("men");
            setSelectedService(null);
          }}
        >
          Men
        </button>

        <button
          className={category === "women" ? "tab-btn active-pink" : "tab-btn"}
          onClick={() => {
            setCategory("women");
            setSelectedService(null);
          }}
        >
          Women
        </button>
      </div>

      <div className="card-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-top">
              <span className="service-tag">{category === "men" ? "Men Care" : "Women Care"}</span>
            </div>
            <h3>{service.name}</h3>
            <p className="service-price">₹{service.price}</p>
            <p className="service-duration">{service.duration}</p>
            <button className="btn btn-primary full-width" onClick={() => setSelectedService(service)}>
              Select Service
            </button>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="selected-panel">
          <h3>Selected Service</h3>
          <p><strong>Name:</strong> {selectedService.name}</p>
          <p><strong>Price:</strong> ₹{selectedService.price}</p>
          <p><strong>Duration:</strong> {selectedService.duration}</p>

          <Link
            to="/bookings"
            state={{ service: selectedService, category: category }}
            className="btn btn-dark inline-btn"
          >
            Book Now
          </Link>
        </div>
      )}
    </div>
  );
}

export default Services;