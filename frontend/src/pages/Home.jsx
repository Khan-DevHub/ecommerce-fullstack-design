import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to Click & Chick Store</h1>
      <p className="home-subtitle">Find the best products at the best prices!</p>

      <Link to="/products" className="btn home-btn">
        Shop Now
      </Link>
    </div>
  );
}

export default Home;
