import React from 'react'

export default function Reservations() {
  return (
    <div className="reservation-container">
      <h2>Reserve Your Table</h2>

      <p>
        Experience delicious food and a warm atmosphere at <b>Taste Heaven</b>.
        Reserve your table in advance to enjoy a comfortable dining experience
        with your family and friends.
      </p>

      <div className="reservation-info">
        <h3>Reservation Details</h3>
        <ul>
          <li>🍽️ Table booking for individuals and families</li>
          <li>🎉 Reservations for birthday parties and celebrations</li>
          <li>💼 Corporate lunch and dinner bookings</li>
          <li>💍 Special arrangements for anniversaries and events</li>
        </ul>
      </div>

      <div className="reservation-contact">
        <h3>Contact for Booking</h3>
        <p>📞 Phone: +91 98765 43210</p>
        <p>📧 Email: reservations@tasteheaven.com</p>
        <p>📍 Location: Madurai, Tamil Nadu</p>
      </div>
    </div>
  )
}
