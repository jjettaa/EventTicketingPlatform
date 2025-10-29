import { useState } from "react";
import Header from "./components/Header/Header";
import EventModel from "./models/EventModel";
import SeatModel from "./models/SeatModel";
import TicketStore from "./models/TicketStore";
import BookingController from "./controllers/BookingController";
import EventList from "./components/EventList/EventList";
import SeatMap from "./components/SeatMap/SeatMap";
import Checkout from "./components/Checkout/Checkout";
import "./App.css";

// 🧩 Create fresh seats for each event so they are independent
const createSeats = () =>
  Array.from({ length: 15 }, (_, i) => new SeatModel(i + 1, "A", i + 1));

const sampleEvents = [
  new EventModel(1, "Rock Concert", "2025-11-15", "Arena Hall", createSeats()),
  new EventModel(2, "Theater Night", "2025-12-01", "Grand Stage", createSeats()),
];

// Store events globally
TicketStore.setEvents(sampleEvents);

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isCheckout, setIsCheckout] = useState(false);

  const handleSeatClick = (seat) => {
    if (!selectedEvent) return;
    BookingController.bookSeat(selectedEvent, seat);
    setSelectedEvent({ ...selectedEvent }); // re-render
  };

  const handleConfirm = () => {
    if (!selectedEvent) return;
    setIsCheckout(true); // go to checkout page instead of clearing seats immediately
  };

  const handleBack = () => {
    setIsCheckout(false);
  };

  return (
    <div className="App">
      <Header />

      {!selectedEvent ? (
        <EventList onSelectEvent={setSelectedEvent} />
      ) : !isCheckout ? (
        <div>
          <SeatMap event={selectedEvent} onSeatClick={handleSeatClick} />
            <div className="button-group">
              <button className="confirm-btn" onClick={handleConfirm}>
                Confirm Booking
              </button>
              <button className="back-btn" onClick={() => setSelectedEvent(null)}>
                Back
              </button>
            </div>
        </div>
      ) : (
        selectedEvent && (
          <Checkout
            event={selectedEvent}
            seats={BookingController.getSelectedSeats(selectedEvent)} // ✅ FIXED: pass event here
            onBack={handleBack}
          />
        )
      )}
    </div>
  );
}
