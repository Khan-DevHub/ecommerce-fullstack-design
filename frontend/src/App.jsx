import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Admin from "./pages/Admin"; // ⭐ CREATE THIS PAGE

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  // ⭐ Load cart from localStorage on start
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // ⭐ Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setToastMessage(`${product.name} added to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);

    setCartItems((prevItems) => {
      const exist = prevItems.find((item) => item._id === product._id);

      if (exist) {
        return prevItems.map((item) =>
          item._id === product._id
            ? { ...exist, qty: exist.qty + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, qty: 1 }];
    });
  };

  // ⭐ Simple admin protection (checks localStorage)
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  return (
    <Router>
      <Navbar cartCount={cartItems.reduce((acc, item) => acc + item.qty, 0)} />

      {/* Toast Notification */}
      {showToast && (
        <div style={toastContainerStyle}>
          <div style={toastContentStyle}>
            <span style={checkIconStyle}>✓</span>
            <p style={{ margin: 0 }}>{toastMessage}</p>
          </div>
        </div>
      )}

      <main style={{ minHeight: "80vh", backgroundColor: "#f8fafc" }}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<ProductList addToCart={addToCart} />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetails addToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart cartItems={cartItems} setCartItems={setCartItems} />
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* ⭐ ADMIN ROUTE */}
          <Route
            path="/admin"
            element={isAdmin ? <Admin /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

// Toast styles
const toastContainerStyle = {
  position: "fixed",
  bottom: "40px",
  right: "40px",
  zIndex: 1000,
};

const toastContentStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  backgroundColor: "#1e293b",
  color: "#fff",
  padding: "16px 24px",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
};

const checkIconStyle = {
  backgroundColor: "#10b981",
  borderRadius: "50%",
  padding: "4px 8px",
  fontWeight: "bold",
};

export default App;