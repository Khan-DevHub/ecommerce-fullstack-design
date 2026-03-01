import React, { useState } from "react";
import axios from "axios";

const Admin = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addProduct = async () => {
    await axios.post("http://localhost:5000/api/products", {
      name,
      price
    });
    alert("Product Added");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Admin Panel</h1>

      <input
        placeholder="Product Name"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={addProduct}>Add Product</button>
    </div>
  );
};

export default Admin;