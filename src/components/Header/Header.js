import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logoArea}>
        <span className={styles.icon}>🎟️</span>
        <h1 className={styles.title}>EventTicket Pro</h1>
        <p className={styles.subtitle}>Design Patterns Demo</p>
      </div>

      <nav className={styles.nav}>
        <a href="#events" className={styles.link}>
        Browse Events
        </a>
        <a href="#tickets" className={styles.link}>
        My Tickets
        </a>
        <div className={styles.notification}>
          <span className={styles.bell}>🔔</span>
          <span className={styles.badge}>3</span>
        </div>
      </nav>
    </header>
  );
}
