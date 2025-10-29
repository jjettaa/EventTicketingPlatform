// src/components/SeatMap/SeatMap.js
import React from "react";
import Seat from "../Seat/Seat";
import styles from "./SeatMap.module.css";

export default function SeatMap({ event, onSeatClick }) {
  if (!event || !event.seats) return <p>No seats available.</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Select Seats for {event.name}</h2>

      <div className={styles.grid}>
        {event.seats.map((seat) => (
          <Seat key={seat.id} seat={seat} onSeatClick={() => onSeatClick(seat)} />
        ))}
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={`${styles.box} ${styles.available}`}></div> Available
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.box} ${styles.selected}`}></div> Selected
        </div>
        <div className={styles.legendItem}>
          <div className={`${styles.box} ${styles.booked}`}></div> Booked
        </div>
      </div>
    </div>
  );
}
