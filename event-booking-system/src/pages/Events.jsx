import { useLocation, useNavigate } from "react-router-dom";
import "../styles/EventDetails.css";

function EventDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const event = location.state?.event;

  // If no event was selected
  if (!event) {
    return (
      <div className="event-not-found">
        <h2>Event Not Found</h2>

        <p>
          Please select an event from the Events page.
        </p>

        <button onClick={() => navigate("/events")}>
          Back to Events
        </button>
      </div>
    );
  }

  // Book Now
  const handleBookNow = () => {
    navigate("/seat-selection", {
      state: {
        event: event,
      },
    });
  };

  return (
    <div className="event-details-page">

      <div className="event-details-container">

        {/* Back Button */}
        <button
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Back to Events
        </button>

        {/* Main Event Details */}
        <div className="event-details-card">

          {/* Event Image */}
          <div className="event-image-section">

            <img
              src={
                event.image ||
                "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=80"
              }
              alt={event.name}
            />

          </div>

          {/* Event Information */}
          <div className="event-info-section">

            <span className="event-category">
              {event.category || "EVENT"}
            </span>

            <h1>
              {event.name}
            </h1>

            <p className="event-description">
              {event.description ||
                "Join us for an unforgettable experience filled with entertainment, excitement and amazing performances."}
            </p>

            {/* Venue */}
            <div className="event-information">

              <div className="information-item">

                <span className="information-icon">
                  📍
                </span>

                <div>
                  <h3>Venue</h3>
                  <p>
                    {event.venue || "Hyderabad"}
                  </p>
                </div>

              </div>

              {/* Date */}
              <div className="information-item">

                <span className="information-icon">
                  📅
                </span>

                <div>
                  <h3>Date</h3>

                  <p>
                    {event.date || "20 September 2026"}
                  </p>
                </div>

              </div>

              {/* Time */}
              <div className="information-item">

                <span className="information-icon">
                  ⏰
                </span>

                <div>
                  <h3>Time</h3>

                  <p>
                    {event.time || "7:00 PM"}
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* About Event */}
        <section className="about-event">

          <h2>
            About Event
          </h2>

          <p>
            {event.about ||
              `Experience ${event.name} live with an incredible atmosphere, amazing performances and unforgettable moments.`}
          </p>

        </section>

        {/* Ticket Section */}
        <section className="ticket-section">

          <h2>
            Ticket Categories
          </h2>

          <div className="ticket-container">

            {/* Silver */}
            <div className="ticket-card">

              <div>
                <h3>
                  Silver
                </h3>

                <p>
                  Standard seating
                </p>
              </div>

              <strong>
                ₹999
              </strong>

            </div>

            {/* Gold */}
            <div className="ticket-card popular-ticket">

              <span className="popular-label">
                POPULAR
              </span>

              <div>
                <h3>
                  Gold
                </h3>

                <p>
                  Premium seating
                </p>
              </div>

              <strong>
                ₹1999
              </strong>

            </div>

            {/* VIP */}
            <div className="ticket-card">

              <div>
                <h3>
                  VIP
                </h3>

                <p>
                  Exclusive seating
                </p>
              </div>

              <strong>
                ₹3999
              </strong>

            </div>

          </div>

          {/* Book Now */}
          <button
            className="book-now-button"
            onClick={handleBookNow}
          >
            Book Now →
          </button>

        </section>

      </div>

    </div>
  );
}

export default EventDetails;