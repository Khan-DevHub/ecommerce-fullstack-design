import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <img src="/logo.png" alt="Click & Chic Logo" className="store-logo" />
        <h2 className="brand">Click & Chic</h2>
      </div>

      {/* Hamburger */}
      <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/products" onClick={closeMenu}>Products</Link>
        <Link to="/cart" onClick={closeMenu}>Cart</Link>
        <div className="nav-actions">
          <Link to="/login" className="btn" onClick={closeMenu}>Login</Link>
          <Link to="/signup" className="btn-outline" onClick={closeMenu}>Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
