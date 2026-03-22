import React, { useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Special from "./Components/Special";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Reservations from "./Components/Reservations";
import Food from "./Components/Food";
import Event from "./Components/Event";
import Service from "./Components/Service";
import "./App.css";

export default function App() {

  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
  };

  return (
    <div
      className="maincontainer"
      style={{
        backgroundColor: dark ? "#121212" : "#ffffff",
        color: dark ? "#063cef" : "#000000",
        minHeight: "100vh"
      }}
    >
      <BrowserRouter>

        <div className="header">

          <Link to="">Home</Link>
          <Link to="/Service">Service</Link>
          <Link to="/Reservations">Reservations</Link>
          <Link to="/About">About</Link>
          <Link to="/Contact">Contact</Link>

          <button className="theme-btn" onClick={toggleTheme}>
            {dark ? "Light Mode" : "Dark Mode"}
          </button>

        </div>

        <Routes>
          <Route path="" element={<Home />} />

          <Route path="/Service" element={<Service />}>
            <Route path="Food" element={<Food />} />
            <Route path="Event" element={<Event />} />
            <Route path="Special" element={<Special />} />
          </Route>

          <Route path="/Reservations" element={<Reservations />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}