import { useState } from "react";
import "./seatselection.css";

const sections = [
  {
    name: "VVIP",
    price: 1499,
    seats: Array.from({ length: 10 }, (_, i) => i + 1),
    booked: [5],
  },
  {
    name: "VIP",
    price: 999,
    seats: Array.from({ length: 10 }, (_, i) => i + 11),
    booked: [12],
  },
  {
    name: "Premium",
    price: 799,
    seats: Array.from({ length: 10 }, (_, i) => i + 21),
    booked: [27],
  },
  {
    name: "Regular",
    price: 499,
    seats: Array.from({ length: 10 }, (_, i) => i + 31),
    booked: [],
  },
];

function SeatSelection() {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatClick = (seat) => {
    setSelectedSeats((previousSeats) => {
      if (previousSeats.includes(seat)) {
        return previousSeats.filter((item) => item !== seat);
      }

      return [...previousSeats, seat];
    });
  };

  const getSeatPrice = (seat) => {
    const section = sections.find((item) =>
      item.seats.includes(seat)
    );

    return section ? section.price : 0;
  };

  const total = selectedSeats.reduce(
    (sum, seat) => sum + getSeatPrice(seat),
    0
  );

  return (
    <div className="seat-page">
      <div className="seat-container">

        {/* Heading */}
        <h1>Select Your Seats</h1>

        <p className="seat-subtitle">
          Choose your preferred seats for the event
        </p>

        {/* Seat Sections */}
        {sections.map((section) => (
          <div className="seat-section" key={section.name}>

            {/* Section Header */}
            <div className="section-header">
              <h2>{section.name}</h2>

              <span>
                ₹{section.price} / seat
              </span>
            </div>

            {/* Seats */}
            <div className="seat-row">
             {section.seats.map((seat) => {
  const isBooked = section.booked.includes(seat);
  const isSelected = selectedSeats.includes(seat);

  return (
    <button
      key={seat}
      type="button"
      disabled={isBooked}
      className={`seat ${
        isBooked
          ? "booked"
          : isSelected
          ? "selected"
          : "available"
      }`}
      onClick={() => handleSeatClick(seat)}
    >
      {seat}
    </button>
  );
})}
            </div>
          </div>
        ))}

        {/* Legend */}
        <div className="legend">

          <div className="legend-item">
            <span className="legend-box available"></span>
            <span>Available</span>
          </div>

          <div className="legend-item">
            <span className="legend-box selected"></span>
            <span>Selected</span>
          </div>

          <div className="legend-item">
            <span className="legend-box booked"></span>
            <span>Booked</span>
          </div>

        </div>

        {/* Booking Summary */}
        <div className="booking-summary">

          <div className="summary-item">
            <strong>🪑 Selected Seats:</strong>

            <span>
              {selectedSeats.length > 0
                ? selectedSeats.join(", ")
                : "None"}
            </span>
          </div>

          <div className="summary-item">
            <strong className="total-label">
              ₹ Total:
            </strong>

            <span className="total-price">
              ₹{total}
            </span>
          </div>

          <button
            type="button"
            className="book-button"
            onClick={() => {
              if (selectedSeats.length === 0) {
                alert("Please select at least one seat.");
                return;
              }

              alert(
                `Seats ${selectedSeats.join(
                  ", "
                )} selected successfully!`
              );
            }}
          >
            Book Now
          </button>

        </div>

      </div>
    </div>
  );
}

export default SeatSelection;