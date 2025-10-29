import styles from "./EventList.module.css";
import TicketStore from "../../models/TicketStore";

export default function EventList({ onSelectEvent }) {
  const events = TicketStore.getEvents();

  return (
    <div className={styles.wrapper}>
      <section id="events">
      <h2 className={styles.heading}>All Events</h2>
      <div className={styles.grid}>
        {events.map((event) => (
          <div key={event.id} className={styles.card}>
            <div className={styles.imageContainer}>
              <img src={event.image || "/default-event.jpg"} alt={event.name} />
              <span className={styles.badge}>
                {event.category?.toUpperCase() || "FEATURED"}
              </span>
            </div>

            <div className={styles.content}>
              <h3>{event.name}</h3>
              <p className={styles.desc}>{event.description || "Join this amazing event and enjoy an unforgettable experience."}</p>

              <div className={styles.details}>
                <p>📅 {event.date}</p>
                <p>📍 {event.location}</p>
                <p>💺 {event.seats?.length || 0} seats available</p>
              </div>

              <div className={styles.bottomRow}>
                <div className={styles.price}>
                  <span className={styles.currency}>$</span>
                  <span className={styles.amount}>{event.price || 75}</span>
                  <span className={styles.onwards}> onwards</span>
                </div>
                <button
                  className={styles.viewBtn}
                  onClick={() => onSelectEvent(event)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      </section>
    </div>
  );
}
