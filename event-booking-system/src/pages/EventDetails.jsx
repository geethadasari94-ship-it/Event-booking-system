import React from "react";
import { useNavigate } from "react-router-dom";
import "./EventDetails.css";

const EventDetails = () => {
  const navigate = useNavigate();

  const event = {
    title: "Thaman's OG Concert",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    description:
      "Experience an electrifying musical night with Thaman and enjoy the powerful music of OG. Get ready for an unforgettable concert filled with amazing performances, energy and entertainment.",
    venue: "Gachibowli Stadium, Hyderabad",
    date: "20 September 2026",
    time: "7:00 PM onwards",
  };

  const handleBookNow = () => {
    navigate("/seat-selection");
  };

  return (
    <div className="event-details-page">

      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* Event Container */}
      <div className="event-details-container">

        {/* Event Image */}
        <div className="event-image-section">
          <img
            src={event.image}
            alt={event.title}
            className="event-main-image"
          />
        </div>

        {/* Event Information */}
        <div className="event-info-section">

          <h1>{event.title}</h1>

          <p className="event-description">
            {event.description}
          </p>

          {/* Event Information */}
          <div className="event-info">

            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h3>Venue</h3>
                <p>{event.venue}</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📅</span>
              <div>
                <h3>Date</h3>
                <p>{event.date}</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">⏰</span>
              <div>
                <h3>Time</h3>
                <p>{event.time}</p>
              </div>
            </div>

          </div>

          {/* Ticket Section */}
          <div className="ticket-section">

            <h2>Choose Your Ticket</h2>

            <div className="ticket-options">

              <div className="ticket-card">
                <h3>Silver</h3>
                <p>₹999</p>
              </div>

              <div className="ticket-card">
                <h3>Gold</h3>
                <p>₹1999</p>
              </div>

              <div className="ticket-card vip-card">
                <h3>VIP</h3>
                <p>₹3999</p>
              </div>

            </div>

          </div>

          {/* Book Now */}
          <button className="book-now-btn" onClick={handleBookNow}>
            Book Now →
          </button>

        </div>
      </div>
    </div>
  );
};

export default EventDetails;