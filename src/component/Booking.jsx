import { Link } from "react-router-dom";
import "./Styles/global.css";
import Navbar from "./Navbar";
import { useState } from "react";

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    service: "",
    phone: "",
    date: "",
    time: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const validateForm = () => {
    if (
      !formData.name ||
      !formData.phone ||
      !formData.service ||
      !formData.date ||
      !formData.time
    ) {
      setError("Please fill in the form");
      return false;
    }
    setError("");
    return true;
  };


  const handleBooking = () => {
    if (!validateForm()) return;

    const phoneNumber = "2349137750726"; // Barber's WhatsApp number
    const message = `
Hey, I would like to book a session.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Date: ${formData.date}
Time: ${formData.time}
    `;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="booking-container">
      <Navbar />
      <div className="booking">
        <div className="book">
          <div className="title">
            <h2>Book an Appointment</h2>
            <p>Enter your details to book an appointment</p>
          </div>

          {error && <p className="error">{error}</p>}

          <div className="name">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="email">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your number..."
              required
            />
          </div>

          <div className="service-date">
            <div className="service">
              <label>Services</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select Service</option>
                <option value="Beard">Beard</option>
                <option value="Haircut">Haircut</option>
                <option value="Haircut and Beard">Haircut and Beard</option>
              </select>
            </div>

            <div className="time">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="date">
            <label>Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="button">
            <button type="submit" onClick={handleBooking}>
              Continue Booking
            </button>
            <Link to="/" className="back-link">
            <i className="bi bi-arrow-left"></i> Back to Home
          </Link>
          </div>

          
        </div>
      </div>
    </div>
  );
};

export default Booking;
