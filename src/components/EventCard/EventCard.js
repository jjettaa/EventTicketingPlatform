// src/components/EventCard/EventCard.js
import styles from "./EventCard.module.css";

export default function EventCard({ event, onSelect }) {
  return (
    <div className={styles.card} onClick={() => onSelect(event)}>
      <h3>{event.name}</h3>
      <p>{event.date}</p>
      <p>{event.venue}</p>
    </div>
  );
}
