// src/models/EventModel.js
export default class EventModel {
  constructor(id, name, date, venue, seats) {
    this.id = id;
    this.name = name;
    this.date = date;
    this.venue = venue;
    this.seats = seats; // an array of SeatModel objects
  }
}
