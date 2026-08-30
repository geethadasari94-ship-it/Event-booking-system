import "./EventDetails.css";

function EventDetails() {
  const handleBookNow = () => {
    window.location.href = "/seat-selection";
  };

  return (
    <div className="event-page">

      {/* Event Image */}
      <div className="event-image">
        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80"
          alt="Thaman's OG Concert"
        />
      </div>

      {/* Event Content */}
      <div className="event-content">

        {/* Event Title */}
        <h1>🎵 Thaman's OG Concert</h1>

        {/* About Event */}
        <h2>About Event</h2>

        <p className="description">
          Experience an amazing musical night with Thaman's live
          performance, powerful music, entertainment and an unforgettable
          concert experience.
        </p>

        {/* Event Information */}
        <div className="event-info">

          <p>
            📍 <strong>Venue:</strong> Gachibowli Stadium, Hyderabad
          </p>

          <p>
            📅 <strong>Date:</strong> 15 September 2026
          </p>

          <p>
            ⏰ <strong>Time:</strong> 7:00 PM onwards
          </p>

        </div>

        {/* Ticket Pricing */}
        <h2>Ticket Pricing</h2>

        <div className="pricing-cards">

          {/* VVIP */}
          <div className="price-card">
            <h3>👑 VVIP</h3>
            <p className="price">₹1499</p>
            <p className="per-seat">per seat</p>
          </div>

          {/* Premium */}
          <div className="price-card">
            <h3>💎 Premium</h3>
            <p className="price">₹799</p>
            <p className="per-seat">per seat</p>
          </div>

          {/* Regular */}
          <div className="price-card">
            <h3>💺 Regular</h3>
            <p className="price">₹499</p>
            <p className="per-seat">per seat</p>
          </div>

        </div>

        {/* Book Now Button */}
        <button
          className="book-now-btn"
          onClick={handleBookNow}
        >
          Book Now
        </button>

      </div>
    </div>
  );
}

export default EventDetails;