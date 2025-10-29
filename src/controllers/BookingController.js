import TicketStore from "../models/TicketStore.js";

class BookingController {
  bookSeat(event, seat) {
    if (!event || !event.id) return;

    // toggle between available <-> selected
    if (seat.status === "available") {
      seat.status = "selected";
      TicketStore.selectSeat(event.id, seat);
    } else if (seat.status === "selected") {
      seat.status = "available";
      TicketStore.selectSeat(event.id, seat); // remove from selected
    }
  }

  confirmBooking(event) {
    if (!event || !event.id) return;
    const selectedSeats = TicketStore.getSelectedSeats(event.id);

    // mark selected as booked
    selectedSeats.forEach((seat) => (seat.status = "booked"));

    // clear only this event's selected seats
    TicketStore.clearSelections(event.id);
  }

  getSelectedSeats(event) {
    if (!event || !event.id) return [];
    return TicketStore.getSelectedSeats(event.id);
  }
}

const bookingController = new BookingController();
export default bookingController;
