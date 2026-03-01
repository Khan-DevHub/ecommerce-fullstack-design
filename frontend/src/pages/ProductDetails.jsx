import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product details:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // Reset button text after 2 seconds
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}><h2>Loading Product...</h2></div>;
  if (!product) return <div style={{ textAlign: 'center', padding: '50px' }}><h2>Product not found!</h2></div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', fontFamily: '"Segoe UI", Roboto, sans-serif' }}>
      
      {/* Navigation Link */}
      <Link to="/products" style={{ textDecoration: 'none', color: '#666', fontSize: '14px', display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
        ← Back to all products
      </Link>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: 'start' }}>
        
        {/* Product Image Section */}
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: "100%", height: "auto", display: 'block', transition: 'transform 0.3s ease' }} 
          />
        </div>

        {/* Product Info Section */}
        <div style={{ padding: '10px' }}>
          <span style={{ textTransform: 'uppercase', color: '#888', letterSpacing: '1px', fontSize: '12px', fontWeight: 'bold' }}>
            {product.category}
          </span>
          <h1 style={{ fontSize: '2.5rem', margin: '10px 0', color: '#1a1a1a' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.8rem', color: '#000', margin: 0 }}>${product.price}</h2>
            <span style={{ 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '12px', 
              fontWeight: 'bold',
              backgroundColor: product.countInStock > 0 ? '#e6f4ea' : '#fce8e6',
              color: product.countInStock > 0 ? '#1e7e34' : '#d93025'
            }}>
              {product.countInStock > 0 ? '✓ In Stock' : '✕ Out of Stock'}
            </span>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />
          
          <p style={{ lineHeight: '1.6', color: '#444', fontSize: '1.1rem', marginBottom: '30px' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Brand: <strong>{product.brand}</strong></p>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Available: <strong>{product.countInStock} units</strong></p>
          </div>

          <button 
            disabled={product.countInStock === 0}
            onClick={handleAdd}
            style={{ 
              width: '100%',
              background: added ? "#27ae60" : "#000", 
              color: "#fff", 
              padding: "18px", 
              border: "none", 
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: product.countInStock === 0 ? "not-allowed" : "pointer", 
              marginTop: "30px",
              transition: 'all 0.2s ease',
              opacity: product.countInStock === 0 ? 0.5 : 1
            }}
          >
            {added ? "✓ Added to Cart!" : (product.countInStock === 0 ? "Out of Stock" : "Add to Cart")}
          </button>
          
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#999', marginTop: '15px' }}>
            Free shipping on orders over $50. 30-day return policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;