import React, { useState } from "react";

export default function Contact() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact-container">

      <h2>Contact Us</h2>

      <p>
        Have questions or want to book a table? Send us a message and our
        team will get back to you soon.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e)=>setMessage(e.target.value)}
          required
        ></textarea>

        <button type="submit">Send Message</button>

      </form>

      <div className="contact-info">
        <h3>Restaurant Information</h3>
        <p>📍 12 Food Street, Madurai, Tamil Nadu</p>
        <p>📞 +91 98765 43210</p>
        <p>📧 info@tasteheaven.com</p>
        <p>🕒 10:00 AM – 10:30 PM</p>
      </div>

    </div>
  );
}