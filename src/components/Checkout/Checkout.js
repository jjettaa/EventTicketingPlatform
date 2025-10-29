import { useState } from "react";
import BookingController from "../../controllers/BookingController";
import TicketStore from "../../models/TicketStore";
import styles from "./Checkout.module.css";

export default function Checkout({ event, seats, onBack }) {
  const [showPayment, setShowPayment] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    paymentMethod: "",
  });

  const subtotal = seats.length * 75;
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleConfirm = () => {
    if (!formData.fullName || !formData.email || !formData.paymentMethod) {
      alert("⚠️ Please fill all fields before confirming your purchase.");
      return;
    }

    // ✅ Mark selected seats as booked
    BookingController.confirmBooking(event);
    TicketStore.saveToStorage(); // persist bookings locally

    alert(`✅ Purchase confirmed for ${formData.fullName}!
Event: ${event.name}
Seats: ${seats.map((s) => `Row ${s.row}-Seat ${s.number}`).join(", ")}
Total: $${total.toFixed(2)}

(No real payment processed.)`);

    // Close modal and return
    setShowPayment(false);
    onBack();
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>🎟️ Ticket Summary</h2>
      <h3 className={styles.eventTitle}>{event.name}</h3>
      <p className={styles.eventDate}>{event.date}</p>

      <div className={styles.section}>
        <h4>Selected Seats ({seats.length})</h4>
        {seats.map((seat) => (
          <div key={seat.id} className={styles.seatRow}>
            <span>
              Row {seat.row} - Seat {seat.number}
            </span>
            <span className={styles.price}>$75</span>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.row}>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className={styles.row}>
          <span>Service Fee</span>
          <span>${serviceFee.toFixed(2)}</span>
        </div>
        <div className={styles.totalRow}>
          <strong>Total</strong>
          <strong>${total.toFixed(2)}</strong>
        </div>
      </div>

      <button
        className={styles.checkoutButton}
        onClick={() => setShowPayment(true)}
      >
        Proceed to Payment
      </button>
      <button className={styles.backButton} onClick={onBack}>
        Back
      </button>

      {/* 💳 Payment Modal */}
      {showPayment && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>💳 Complete Your Purchase</h2>
            <p>Enter your details to confirm ticket purchase</p>

            <div className={styles.formGroup}>
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Payment Method</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                <option value="">Select payment method</option>
                <option value="credit">💳 Credit Card</option>
                <option value="paypal">🟡 PayPal</option>
                <option value="applepay">🍎 Apple Pay</option>
              </select>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.cancelBtn}
                onClick={() => setShowPayment(false)}
              >
                Cancel
              </button>
              <button className={styles.confirmBtn} onClick={handleConfirm}>
                Confirm Purchase
              </button>
            </div>

            <p className={styles.note}>
              🔒 This is a demo. No real payment is processed.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
