import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Bookings() {
  const location = useLocation();
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [bookingList, setBookingList] = useState([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null);

  const selectedService = location.state?.service || null;

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("salonBookings")) || [];
    setBookingList(storedBookings);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    const today = new Date().toISOString().split("T")[0];

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!date) {
      newErrors.date = "Date is required";
    } else if (date < today) {
      newErrors.date = "Past date is not allowed";
    }

    if (!time) {
      newErrors.time = "Time is required";
    }

    if (!selectedService && editId === null) {
      newErrors.service = "Please select a service first";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setName("");
    setDate("");
    setTime("");
    setEditId(null);
    setErrors({});
  };

  const handleBooking = () => {
    setMessage("");

    if (!validateForm()) {
      return;
    }

    if (editId !== null) {
      const updatedBookings = bookingList.map((booking) =>
        booking.id === editId
          ? {
              ...booking,
              customerName: name,
              date: date,
              time: time
            }
          : booking
      );

      setBookingList(updatedBookings);
      localStorage.setItem("salonBookings", JSON.stringify(updatedBookings));
      setMessage("Booking updated successfully!");
      resetForm();
      return;
    }

    const newBooking = {
      id: Date.now(),
      customerName: name,
      serviceName: selectedService.name,
      date: date,
      time: time,
      status: "Pending"
    };

    const updatedBookings = [...bookingList, newBooking];
    setBookingList(updatedBookings);
    localStorage.setItem("salonBookings", JSON.stringify(updatedBookings));

    setMessage("Booking confirmed successfully!");
    resetForm();
  };

  const handleDelete = (id) => {
    const updatedBookings = bookingList.filter((booking) => booking.id !== id);
    setBookingList(updatedBookings);
    localStorage.setItem("salonBookings", JSON.stringify(updatedBookings));
    setMessage("Booking deleted successfully!");

    if (editId === id) {
      resetForm();
    }
  };

  const handleEdit = (booking) => {
    setName(booking.customerName);
    setDate(booking.date);
    setTime(booking.time);
    setEditId(booking.id);
    setErrors({});
    setMessage("You are editing this booking now.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container">
      <section className="page-header">
        <h2>Booking Page</h2>
        <p>Fill in your details and confirm your appointment.</p>
      </section>

      {selectedService || editId !== null ? (
        <div className="booking-layout">
          <div className="form-card">
            <h3>{editId !== null ? "Edit Your Appointment" : "Book Your Appointment"}</h3>

            {editId === null && selectedService && (
              <div className="service-highlight">
                <span>Selected Service</span>
                <strong>{selectedService.name}</strong>
              </div>
            )}

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label>Select Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              {errors.date && <p className="error-text">{errors.date}</p>}
            </div>

            <div className="form-group">
              <label>Select Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
              {errors.time && <p className="error-text">{errors.time}</p>}
              {errors.service && <p className="error-text">{errors.service}</p>}
            </div>

            <div className="button-row">
              <button className="btn btn-primary" onClick={handleBooking}>
                {editId !== null ? "Update Booking" : "Confirm Booking"}
              </button>

              {editId !== null && (
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    resetForm();
                    setMessage("Edit cancelled.");
                  }}
                >
                  Cancel
                </button>
              )}
            </div>

            {message && <div className="success-box">{message}</div>}
          </div>

          <div className="info-card">
            <h3>Booking Tips</h3>
            <ul className="feature-list dark-list">
              <li>Choose a future date only</li>
              <li>Review the selected service before booking</li>
              <li>You can edit or delete appointments later</li>
              <li>Admin can approve and complete bookings</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="empty-box">No service selected. Please go to the Services page first.</div>
      )}

      <div className="list-card">
        <h3>Booking List</h3>

        {bookingList.length === 0 ? (
          <div className="empty-box">No bookings yet.</div>
        ) : (
          <div className="booking-grid">
            {bookingList.map((booking) => (
              <div key={booking.id} className="booking-item">
                <div className="booking-item-top">
                  <h4>{booking.customerName}</h4>
                  <span className="status-pill">{booking.status || "Pending"}</span>
                </div>

                <p><strong>Service:</strong> {booking.serviceName}</p>
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Time:</strong> {booking.time}</p>

                <div className="button-row">
                  <button className="btn btn-edit" onClick={() => handleEdit(booking)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDelete(booking.id)}>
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

export default Bookings;