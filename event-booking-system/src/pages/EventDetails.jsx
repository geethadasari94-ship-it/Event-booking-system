import React from "react";
import { useNavigate } from "react-router-dom";

function EventDetails() {
  return (
    <div className="event-page">
      <div className="event-card">

        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
          alt="Thaman OG Concert"
          className="event-image"
        />

        <div className="event-content">

          <h1>Thaman's OG Concert</h1>

          <p className="description">
            Experience an amazing musical night with Thaman and enjoy
            powerful live performances with music, entertainment and fun.
          </p>

          <div className="details">
            <p>
              <strong>📍 Venue:</strong> Gachibowli Stadium, Hyderabad
            </p>

            <p>
              <strong>📅 Date:</strong> 15 September 2026
            </p>

            <p>
              <strong>⏰ Time:</strong> 7:00 PM
            </p>
          </div>

          <h2>Ticket Prices</h2>

          <div className="prices">

            <div className="price-box">
              <h3>Silver</h3>
              <p>₹999</p>
            </div>

            <div className="price-box">
              <h3>Gold</h3>
              <p>₹1999</p>
            </div>

            <div className="price-box">
              <h3>VIP</h3>
              <p>₹3999</p>
            </div>

          </div>

          <button className="book-btn">
            Book Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default EventDetails;