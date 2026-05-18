import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🎫 EventHub
      </Link>
      <ul className="navbar-links">
        <li><Link to="/">Events</Link></li>
        <li><Link to="/registrations">Registrations</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
