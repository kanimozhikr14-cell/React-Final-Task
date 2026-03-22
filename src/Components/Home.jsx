import React from 'react'
import restaurant from "../assets/restaurant.jpg";

export default function Home() {
  return (
    
    <div className="home-container">

      <div className="cover">
        <img src={restaurant} alt="Restaurant" />

        <div className="cover-text">
          <h1>Taste Heaven</h1>
          <p>Taste the Heaven in Every Bite</p>
        </div>

      </div>

      <p>
        Taste Haven is a place where delicious food meets a warm and
        comfortable dining experience. Our restaurant offers a wide variety
        of cuisines prepared by expert chefs using fresh ingredients and
        authentic recipes.
      </p>

      <p>
        Whether you are planning a family dinner, a celebration with friends,
        or a special event, we provide the perfect atmosphere and exceptional
        service to make your visit memorable.
      </p>

      <p>
        Explore our services to enjoy dine-in experiences, catering for
        events, and special chef-crafted dishes made just for you.
      </p>

      <footer className="footer">
        <p>© 2026 Taste Haven Restaurant</p>
        <p>123 Food Street, Chennai, India</p>
        <p>Phone: +91 98765 43210</p>
        <p>Email: info@tastehaven.com</p>
      </footer>

    </div>
  )
}