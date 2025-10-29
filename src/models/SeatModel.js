// src/models/SeatModel.js
export default class SeatModel {
  constructor(id, row, number) {
    this.id = id;
    this.row = row;
    this.number = number;
    this.status = "available"; // ✅ available | selected | booked
  }
}
