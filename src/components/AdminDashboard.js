import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, completed: 0 });

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("salonBookings")) || [];
    setBookings(storedBookings);
  }, []);

  useEffect(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => (b.status || "Pending") === "Pending").length;
    const approved = bookings.filter((b) => b.status === "Approved").length;
    const completed = bookings.filter((b) => b.status === "Completed").length;
    setStats({ total, pending, approved, completed });
  }, [bookings]);

  const updateStatus = (id, newStatus) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === id ? { ...booking, status: newStatus } : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem("salonBookings", JSON.stringify(updatedBookings));
  };

  const deleteBooking = (id) => {
    const updatedBookings = bookings.filter((booking) => booking.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem("salonBookings", JSON.stringify(updatedBookings));
  };

  const filteredBookings = bookings.filter((booking) => {
    const bookingStatus = booking.status || "Pending";
    const matchesStatus = filterStatus === "All" || bookingStatus === filterStatus;
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.serviceName.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="container">
      <section className="page-header">
        <h2>Salon Admin Dashboard</h2>
        <p>Monitor bookings, filter records, and update service status.</p>
      </section>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Bookings</span>
          <h3>{stats.total}</h3>
        </div>
        <div className="stat-card">
          <span>Pending</span>
          <h3>{stats.pending}</h3>
        </div>
        <div className="stat-card">
          <span>Approved</span>
          <h3>{stats.approved}</h3>
        </div>
        <div className="stat-card">
          <span>Completed</span>
          <h3>{stats.completed}</h3>
        </div>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by customer or service"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="list-card">
        <h3>Manage Appointments</h3>

        {filteredBookings.length === 0 ? (
          <div className="empty-box">No bookings found.</div>
        ) : (
          <div className="booking-grid">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="booking-item">
                <div className="booking-item-top">
                  <h4>{booking.customerName}</h4>
                  <span className="status-pill">{booking.status || "Pending"}</span>
                </div>

                <p><strong>Service:</strong> {booking.serviceName}</p>
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Time:</strong> {booking.time}</p>

                <div className="admin-actions">
                  <button className="btn btn-approve" onClick={() => updateStatus(booking.id, "Approved")}>
                    Approve
                  </button>
                  <button className="btn btn-complete" onClick={() => updateStatus(booking.id, "Completed")}>
                    Complete
                  </button>
                  <button className="btn btn-secondary" onClick={() => updateStatus(booking.id, "Pending")}>
                    Pending
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteBooking(booking.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;