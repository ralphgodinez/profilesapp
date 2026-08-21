import { useState } from "react";
import "./App.css";

function App() {
  // Flight search
  const [from, setFrom] = useState("Sydney");
  const [to, setTo] = useState("Manila");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);

  // Application screens
  const [showFlights, setShowFlights] = useState(false);
  const [showPassengerForm, setShowPassengerForm] = useState(false);
  const [showTicket, setShowTicket] = useState(false);

  // Passenger details
  const [passengerName, setPassengerName] = useState("");
  const [email, setEmail] = useState("");
  const [passport, setPassport] = useState("");
  const [seat, setSeat] = useState("12A");

  // Booking
  const [bookingReference, setBookingReference] = useState("");

  // Search flight
  const searchFlight = (event) => {
    event.preventDefault();

    if (!date) {
      alert("Please select a departure date.");
      return;
    }

    if (from === to) {
      alert("Departure and destination cannot be the same.");
      return;
    }

    setShowFlights(true);
    setShowPassengerForm(false);
    setShowTicket(false);
  };

  // Select flight
  const selectFlight = () => {
    setShowPassengerForm(true);

    setTimeout(() => {
      document
        .getElementById("passenger-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Confirm booking
  const confirmBooking = (event) => {
    event.preventDefault();

    if (!passengerName || !email || !passport) {
      alert("Please complete all passenger details.");
      return;
    }

    const reference =
      "AIR" + Math.floor(10000 + Math.random() * 90000);

    setBookingReference(reference);
    setShowTicket(true);

    setTimeout(() => {
      document
        .getElementById("ticket-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Start a new booking
  const newBooking = () => {
    setShowFlights(false);
    setShowPassengerForm(false);
    setShowTicket(false);

    setPassengerName("");
    setEmail("");
    setPassport("");
    setBookingReference("");
    setDate("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            ✈️ SkyBook
          </div>

          <nav>
            <a href="#search">Book Flight</a>
            <a href="#about">About</a>
          </nav>
        </div>

        <div className="hero">
          <h1>Airport Online Ticketing</h1>

          <p>
            Search, book and receive your digital airline ticket
            online.
          </p>
        </div>
      </header>

      <main>

        {/* SEARCH SECTION */}
        <section className="search-section" id="search">

          <div className="section-title">
            <h2>Search for a Flight</h2>

            <p>
              Enter your travel details below.
            </p>
          </div>

          <form
            className="search-form"
            onSubmit={searchFlight}
          >

            <div className="form-group">
              <label htmlFor="from">
                From
              </label>

              <select
                id="from"
                value={from}
                onChange={(event) =>
                  setFrom(event.target.value)
                }
              >
                <option value="Sydney">
                  Sydney (SYD)
                </option>

                <option value="Melbourne">
                  Melbourne (MEL)
                </option>

                <option value="Brisbane">
                  Brisbane (BNE)
                </option>

                <option value="Perth">
                  Perth (PER)
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="to">
                To
              </label>

              <select
                id="to"
                value={to}
                onChange={(event) =>
                  setTo(event.target.value)
                }
              >
                <option value="Manila">
                  Manila (MNL)
                </option>

                <option value="Singapore">
                  Singapore (SIN)
                </option>

                <option value="Tokyo">
                  Tokyo (NRT)
                </option>

                <option value="Auckland">
                  Auckland (AKL)
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">
                Departure Date
              </label>

              <input
                id="date"
                type="date"
                value={date}
                onChange={(event) =>
                  setDate(event.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="passengers">
                Passengers
              </label>

              <select
                id="passengers"
                value={passengers}
                onChange={(event) =>
                  setPassengers(event.target.value)
                }
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
                <option value="5">5 Passengers</option>
              </select>
            </div>

            <button
              className="primary-button"
              type="submit"
            >
              🔍 Search Flights
            </button>

          </form>
        </section>

        {/* FLIGHT RESULTS */}
        {showFlights && (
          <section className="results-section">

            <div className="section-title">
              <h2>Available Flight</h2>

              <p>
                {from} → {to} | {passengers} passenger(s)
              </p>
            </div>

            <div className="flight-card">

              <div className="airline">
                <div className="airline-logo">
                  ✈️
                </div>

                <div>
                  <h3>SkyBook Airlines</h3>
                  <p>Flight SB123</p>
                </div>
              </div>

              <div className="flight-route">

                <div>
                  <strong>10:00 AM</strong>
                  <span>{from}</span>
                </div>

                <div className="flight-line">
                  ───────── ✈ ─────────
                  <small>8h 00m</small>
                </div>

                <div>
                  <strong>6:00 PM</strong>
                  <span>{to}</span>
                </div>

              </div>

              <div className="flight-details">

                <div>
                  <span>Class</span>
                  <strong>Economy</strong>
                </div>

                <div>
                  <span>Baggage</span>
                  <strong>20 kg</strong>
                </div>

                <div>
                  <span>Price</span>
                  <strong>$350</strong>
                </div>

              </div>

              <button
                className="primary-button"
                onClick={selectFlight}
              >
                Select Flight
              </button>

            </div>

          </section>
        )}

        {/* PASSENGER FORM */}
        {showPassengerForm && (
          <section
            className="form-section"
            id="passenger-section"
          >

            <div className="section-title">
              <h2>Passenger Details</h2>

              <p>
                Please enter the passenger information.
              </p>
            </div>

            <form
              className="passenger-form"
              onSubmit={confirmBooking}
            >

              <div className="form-group">
                <label htmlFor="name">
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter full name"
                  value={passengerName}
                  onChange={(event) =>
                    setPassengerName(event.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="passport">
                  Passport Number
                </label>

                <input
                  id="passport"
                  type="text"
                  placeholder="Enter passport number"
                  value={passport}
                  onChange={(event) =>
                    setPassport(event.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="seat">
                  Seat
                </label>

                <select
                  id="seat"
                  value={seat}
                  onChange={(event) =>
                    setSeat(event.target.value)
                  }
                >
                  <option value="12A">12A</option>
                  <option value="12B">12B</option>
                  <option value="13A">13A</option>
                  <option value="13B">13B</option>
                  <option value="14A">14A</option>
                  <option value="14B">14B</option>
                </select>
              </div>

              <div className="booking-summary">

                <h3>Booking Summary</h3>

                <p>
                  <span>Flight</span>
                  <strong>SB123</strong>
                </p>

                <p>
                  <span>Route</span>
                  <strong>
                    {from} → {to}
                  </strong>
                </p>

                <p>
                  <span>Date</span>
                  <strong>{date}</strong>
                </p>

                <p>
                  <span>Passengers</span>
                  <strong>{passengers}</strong>
                </p>

                <p className="total">
                  <span>Total</span>
                  <strong>
                    ${350 * Number(passengers)}
                  </strong>
                </p>

              </div>

              <button
                className="primary-button"
                type="submit"
              >
                🎫 Confirm Booking
              </button>

            </form>

          </section>
        )}

        {/* DIGITAL TICKET */}
        {showTicket && (
          <section
            className="ticket-section"
            id="ticket-section"
          >

            <div className="ticket">

              <div className="ticket-header">
                <h2>🎫 E-Ticket</h2>
                <span>CONFIRMED</span>
              </div>

              <div className="booking-reference">
                <span>Booking Reference</span>

                <strong>
                  {bookingReference}
                </strong>
              </div>

              <div className="ticket-route">

                <div>
                  <small>FROM</small>
                  <strong>{from}</strong>
                </div>

                <div className="arrow">
                  ✈️
                </div>

                <div>
                  <small>TO</small>
                  <strong>{to}</strong>
                </div>

              </div>

              <div className="ticket-info">

                <div>
                  <span>Passenger</span>
                  <strong>{passengerName}</strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>{email}</strong>
                </div>

                <div>
                  <span>Flight</span>
                  <strong>SB123</strong>
                </div>

                <div>
                  <span>Date</span>
                  <strong>{date}</strong>
                </div>

                <div>
                  <span>Seat</span>
                  <strong>{seat}</strong>
                </div>

                <div>
                  <span>Class</span>
                  <strong>Economy</strong>
                </div>

              </div>

              <div className="ticket-footer">
                <p>
                  Please arrive at the airport at least
                  2 hours before departure.
                </p>
              </div>

            </div>

            <button
              className="secondary-button"
              onClick={newBooking}
            >
              + New Booking
            </button>

          </section>
        )}

        {/* ABOUT */}
        <section
          className="about-section"
          id="about"
        >

          <h2>About SkyBook</h2>

          <p>
            SkyBook is a simple online airport ticketing
            application developed using React and Vite.
            This application demonstrates flight searching,
            passenger registration and digital ticket
            generation.
          </p>

        </section>

      </main>

      <footer>
        <p>
          © 2026 SkyBook Airport Ticketing System
        </p>

        <p>
          React + Vite + AWS Amplify
        </p>
      </footer>

    </div>
  );
}

export default App;