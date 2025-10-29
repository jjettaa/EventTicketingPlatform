// src/components/Seat/Seat.js
import React from "react";
import styles from "./Seat.module.css";

export default function Seat({ seat, onSeatClick }) {
  let seatClass = styles.seat;

  if (seat.status === "booked") seatClass += ` ${styles.booked}`;
  else if (seat.status === "selected") seatClass += ` ${styles.selected}`;
  else seatClass += ` ${styles.available}`;

  return (
    <button
      className={seatClass}
      onClick={seat.status !== "booked" ? onSeatClick : undefined}
      disabled={seat.status === "booked"}
    >
      {seat.row}-{seat.number}
    </button>
  );
}
