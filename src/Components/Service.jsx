import React from 'react'
import { Link, Outlet } from "react-router-dom";


export default function Service() {
  return (
    <div>
      <h2>Service</h2>
      <div className="nested-head">
        <Link to="Food">Food</Link>
        <Link to="Event">Events</Link>
        <Link to= "Special">Special Events</Link>
      </div>
      <Outlet/>
    </div>
  )
}
