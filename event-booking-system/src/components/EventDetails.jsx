import "./EventDetails.css";

const events = {
  ogConcert: {
    id: 1,
    title: "Thaman's OG Concert",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a",
    about:
      "Experience an amazing musical night with Thaman's live performance, powerful music, entertainment and an unforgettable concert experience.",
    venue: "Gachibowli Stadium, Hyderabad",
    date: "15 September 2026",
    time: "7:00 PM onwards",
    silver: 999,
    gold: 1999,
    vip: 3999,
  },

  summerMusicFest: {
    id: 2,
    title: "Summer Music Fest 2026",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3",
    about:
      "Enjoy a spectacular evening filled with live music, energetic performances and entertainment.",
    venue: "Ramoji Film City, Hyderabad",
    date: "20 September 2026",
    time: "6:30 PM onwards",
    silver: 799,
    gold: 1499,
    vip: 2999,
  },

  comedyNight: {
    id: 3,
    title: "Comedy Night Live",
    image:
      "https://images.unsplash.com/photo-1527224857830-43a7acc85260",
    about:
      "Enjoy a fun-filled comedy evening with entertaining performances and hilarious moments.",
    venue: "Shilpakala Vedika, Hyderabad",
    date: "25 September 2026",
    time: "7:30 PM onwards",
    silver: 599,
    gold: 999,
    vip: 1999,
  },

  cricketFinal: {
    id: 4,
    title: "Championship Cricket Final",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    about:
      "Watch an exciting championship cricket match and enjoy an unforgettable live stadium experience.",
    venue: "Rajiv Gandhi International Stadium, Hyderabad",
    date: "5 October 2026",
    time: "6:00 PM onwards",
    silver: 999,
    gold: 2499,
    vip: 4999,
  },

  danceFestival: {
    id: 5,
    title: "Dance & Culture Festival",
    image:
      "https://images.unsplash.com/photo-1535525153412-5a42439a210d",
    about:
      "Celebrate music, dance and culture through spectacular live performances and artistic shows.",
    venue: "Hitex Exhibition Centre, Hyderabad",
    date: "12 October 2026",
    time: "5:00 PM onwards",
    silver: 499,
    gold: 999,
    vip: 1999,
  },
};

// Member 2 displays ONE selected event
const selectedEvent = events.ogConcert;

function EventDetails() {
  const handleBookNow = () => {
    window.location.href = "/seat-selection";
  };

  return (
    <div className="event-details-page">
      <div className="event-details-card">

        {/* Event Image */}
        <img
          src={selectedEvent.image}
          alt={selectedEvent.title}
          className="event-image"
        />

        <div className="event-content">

          {/* Event Title */}
          <h1>🎵 {selectedEvent.title}</h1>

          {/* About Event */}
          <section>
            <h2>About Event</h2>
            <p>{selectedEvent.about}</p>
          </section>

          {/* Event Information */}
          <section className="event-info">
            <p>
              <strong>📍 Venue:</strong> {selectedEvent.venue}
            </p>

            <p>
              <strong>📅 Date:</strong> {selectedEvent.date}
            </p>

            <p>
              <strong>⏰ Time:</strong> {selectedEvent.time}
            </p>
          </section>

          {/* Ticket Pricing */}
          <section>
            <h2>Ticket Pricing</h2>

            <div className="ticket-options">

              <div className="ticket">
                <h3>🥈 Silver</h3>
                <p>₹{selectedEvent.silver}</p>
              </div>

              <div className="ticket">
                <h3>🥇 Gold</h3>
                <p>₹{selectedEvent.gold}</p>
              </div>

              <div className="ticket">
                <h3>⭐ VIP</h3>
                <p>₹{selectedEvent.vip}</p>
              </div>

            </div>
          </section>

          {/* Book Now */}
          <button
            className="book-btn"
            onClick={handleBookNow}
          >
            Book Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default EventDetails;