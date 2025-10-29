// src/models/TicketStore.js

class TicketStore {
  constructor() {
    if (!TicketStore.instance) {
      this.events = [];
      this.selectedSeats = new Map(); // eventId -> array of seats
      this.loadFromStorage(); // ✅ load saved bookings
      TicketStore.instance = this;
    }
    return TicketStore.instance;
  }

  // -----------------------------
  // Core event + seat logic
  // -----------------------------

  setEvents(events) {
    this.events = events;
  }

  getEvents() {
    return this.events;
  }

  selectSeat(eventId, seat) {
    const seats = this.selectedSeats.get(eventId) || [];
    const exists = seats.find((s) => s.id === seat.id);

    if (exists) {
      // toggle off
      this.selectedSeats.set(
        eventId,
        seats.filter((s) => s.id !== seat.id)
      );
    } else {
      // select
      this.selectedSeats.set(eventId, [...seats, seat]);
    }
  }

  clearSelections(eventId) {
    this.selectedSeats.delete(eventId);
  }

  getSelectedSeats(eventId) {
    return this.selectedSeats.get(eventId) || [];
  }

  // -----------------------------
  // 🟣 Persistence (new methods)
  // -----------------------------

  saveToStorage() {
    const data = this.events.map((event) => ({
      id: event.id,
      name: event.name,
      date: event.date,
      location: event.location,
      seats: event.seats.map((s) => ({
        id: s.id,
        row: s.row,
        number: s.number,
        status: s.status,
      })),
    }));

    localStorage.setItem("ticketing_data", JSON.stringify(data));
  }

  loadFromStorage() {
    const saved = localStorage.getItem("ticketing_data");
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);
      this.events = parsed;
    } catch (err) {
      console.error("Failed to load from storage", err);
    }
  }
}

// ✅ Create singleton
const instance = new TicketStore();
//Object.freeze(instance);

export default instance;
