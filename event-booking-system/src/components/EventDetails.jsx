import "./EventDetails.css";

function EventDetails() {
  const handleBookNow = () => {
    window.location.href = "/seat-selection";
  };

  return (
    <div className="event-page">

      <div className="event-image">
        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80"
          alt="Thaman OG Concert"
        />
      </div>

      <div className="event-content">

        <h1>🎵 Thaman&apos;s OG Concert</h1>

        <h2>About Event</h2>

        <p className="description">
          Experience an amazing musical night with Thaman&apos;s live
          performance, powerful music, entertainment and an unforgettable
          concert experience.
        </p>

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

        <h2>Ticket Pricing</h2>

        <div className="pricing-cards">

          <div className="price-card vvip">
            <h3>👑 VVIP</h3>
            <p className="price">₹1499</p>
            <p className="per-seat">per seat</p>
          </div>

          <div className="price-card premium">
            <h3>💎 Premium</h3>
            <p className="price">₹799</p>
            <p className="per-seat">per seat</p>
          </div>

          <div className="price-card regular">
            <h3>💺 Regular</h3>
            <p className="price">₹499</p>
            <p className="per-seat">per seat</p>
          </div>

          <div className="price-card vip">
            <h3>⭐ VIP</h3>
            <p className="price">₹299</p>
            <p className="per-seat">per seat</p>
          </div>

        </div>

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