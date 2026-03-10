import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand-block">
          <h1 className="brand-title">Glow & Grace Salon</h1>
          <p className="brand-subtitle">Booking Management System</p>
        </div>

        <nav className="nav-links">
          <Link className={location.pathname === "/" ? "nav-link active" : "nav-link"} to="/">
            Home
          </Link>
          <Link className={location.pathname === "/services" ? "nav-link active" : "nav-link"} to="/services">
            Services
          </Link>
          <Link className={location.pathname === "/bookings" ? "nav-link active" : "nav-link"} to="/bookings">
            Bookings
          </Link>
          <Link className={location.pathname === "/admin" ? "nav-link active" : "nav-link"} to="/admin">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;