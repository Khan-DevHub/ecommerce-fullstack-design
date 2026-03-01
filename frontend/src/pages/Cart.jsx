import React, { useState } from "react";
import { Link } from "react-router-dom";

const Cart = ({ cartItems, setCartItems }) => {
  const [showCheckout, setShowCheckout] = useState(false);

  const removeItem = (id) =>
    setCartItems(cartItems.filter((item) => item._id !== id));

  const updateQty = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item._id === id ? { ...item, qty: newQty } : item
      )
    );
  };

  const total = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setShowCheckout(true);
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h1 style={mainHeading}>Your Shopping Cart</h1>
          <p style={subHeading}>
            Review items and proceed to checkout
          </p>
        </div>

        {cartItems.length > 0 ? (
          <div style={gridStyle}>

            {/* Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {cartItems.map((item) => (
                <div key={item._id} style={cardStyle}>
                  <img src={item.image} alt={item.name} style={imgStyle} />

                  <div style={{ flex: 1 }}>
                    <div style={itemTopRow}>
                      <h3 style={itemName}>{item.name}</h3>
                      <span style={itemPrice}>
                        ${(item.price * item.qty).toLocaleString()}
                      </span>
                    </div>

                    <p style={unitPrice}>
                      Unit Price: ${item.price.toLocaleString()}
                    </p>

                    <div style={itemBottomRow}>
                      <div style={qtyBox}>
                        <button onClick={() => updateQty(item._id, item.qty - 1)} style={qtyBtn}>−</button>
                        <span style={{ fontWeight: "700" }}>{item.qty}</span>
                        <button onClick={() => updateQty(item._id, item.qty + 1)} style={qtyBtn}>+</button>
                      </div>

                      <button onClick={() => removeItem(item._id)} style={removeBtn}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={summaryStyle}>
              <h2 style={{ marginBottom: "20px" }}>Order Summary</h2>

              <div style={row}>
                <span>Subtotal</span>
                <b>${total.toLocaleString()}</b>
              </div>

              <div style={row}>
                <span>Shipping</span>
                <span style={{ color: "#10b981" }}>Free</span>
              </div>

              <hr style={{ margin: "20px 0" }} />

              <div style={{ ...row, fontSize: "1.2rem" }}>
                <b>Total</b>
                <b style={{ color: "#4f46e5" }}>${total.toLocaleString()}</b>
              </div>

              <button style={checkoutBtn} onClick={handleCheckout}>
                Checkout Now
              </button>

              <Link to="/products" style={continueLink}>
                ← Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div style={emptyBox}>
            <h2>Your Cart is Empty 🛒</h2>
            <Link to="/products" style={startBtn}>
              Start Shopping
            </Link>
          </div>
        )}

        {/* Checkout Popup */}
        {showCheckout && (
          <div style={overlay}>
            <div style={popup}>
              <h2 style={{ color: "#4f46e5" }}>Order Confirmed 🎉</h2>
              <p>Your order has been placed successfully.</p>
              <h3>Total Paid: ${total.toLocaleString()}</h3>

              <button
                style={checkoutBtn}
                onClick={() => {
                  setShowCheckout(false);
                  setCartItems([]);
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

/* ---------- STYLES ---------- */

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
  padding: "60px 20px",
};

const containerStyle = {
  maxWidth: "1200px",
  margin: "0 auto",
};

const mainHeading = {
  fontSize: "2.8rem",
  fontWeight: "800",
  color: "#4f46e5",
};

const subHeading = {
  color: "#64748b",
  marginTop: "8px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 380px",
  gap: "40px",
};

const cardStyle = {
  display: "flex",
  gap: "20px",
  background: "#fff",
  padding: "20px",
  borderRadius: "18px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
};

const imgStyle = {
  width: "130px",
  height: "130px",
  objectFit: "cover",
  borderRadius: "12px",
};

const itemTopRow = {
  display: "flex",
  justifyContent: "space-between",
};

const itemName = {
  fontSize: "1.2rem",
  fontWeight: "600",
};

const itemPrice = {
  fontSize: "1.3rem",
  fontWeight: "700",
};

const unitPrice = {
  color: "#94a3b8",
  margin: "8px 0 20px",
};

const itemBottomRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const qtyBox = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  background: "#f1f5f9",
  padding: "6px 12px",
  borderRadius: "10px",
};

const qtyBtn = {
  border: "none",
  background: "#fff",
  width: "28px",
  height: "28px",
  borderRadius: "6px",
  cursor: "pointer",
};

const removeBtn = {
  border: "none",
  background: "none",
  color: "#ef4444",
  cursor: "pointer",
};

const summaryStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "18px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  height: "fit-content",
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "10px",
};

const checkoutBtn = {
  width: "100%",
  marginTop: "20px",
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  padding: "16px",
  borderRadius: "12px",
  fontWeight: "700",
  cursor: "pointer",
};

const continueLink = {
  display: "block",
  marginTop: "16px",
  textAlign: "center",
  color: "#64748b",
  textDecoration: "none",
};

const emptyBox = {
  textAlign: "center",
  padding: "100px",
  background: "#fff",
  borderRadius: "20px",
};

const startBtn = {
  display: "inline-block",
  marginTop: "20px",
  background: "#0f172a",
  color: "#fff",
  padding: "12px 30px",
  borderRadius: "10px",
  textDecoration: "none",
};

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const popup = {
  background: "#fff",
  padding: "40px",
  borderRadius: "18px",
  textAlign: "center",
};

export default Cart;