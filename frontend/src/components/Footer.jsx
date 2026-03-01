import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Brand */}
        <div className="footer-section brand">
          <Link to="/" className="footer-logo">
            Click & Chic  Store
          </Link><br />
          <span className="footer-tagline">
            Premium Shopping
          </span>
        </div>

        {/* Navigation */}
        <nav className="footer-nav">
          <span className="follow-text"><b> Go To Page:</b></span><br/>
          <Link to="/">Home</Link><br />
          <Link to="/products">Products</Link><br />
          <Link to="/cart">Cart</Link>
        </nav>

        {/* Social */}
        <div className="footer-socials">
          <span className="follow-text"><b>Follow:</b></span><br/>
          <a href="#fb"><b>FB</b></a><br />
          <a href="#ig"><b>IG</b></a><br />
          <a href="#tw"><b>TW</b></a><br />
        </div>

      </div>

      <div className="footer-bottom">
        &copy; {currentYear} <strong>MyStore</strong>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
