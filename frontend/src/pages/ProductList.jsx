import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ProductList = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clickedId, setClickedId] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddClick = (product) => {
    addToCart(product);
    setClickedId(product._id);
    setTimeout(() => setClickedId(null), 2000);
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading...</div>;

  return (
    <div
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(241,245,249,0.96) 100%)`,
        minHeight: '100vh',
        padding: '60px 20px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Main Top Heading */}
        <div style={{ marginBottom: '60px', textAlign: 'center' }}>
          <h1 style={{
            fontSize: '2.8rem',
            fontWeight: '800',
            color: '#4f46e5'
          }}>
            Explore Our Products
          </h1>
          <p style={{
            color: '#64748b',
            fontSize: '1.1rem',
            marginTop: '8px'
          }}>
            Browse and add your favorite items to the cart.
          </p>
        </div>

        {/* Product Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
          {products.map((product) => (
            <div key={product._id} style={cardStyle}>
              <Link to={`/product/${product._id}`}>
                <img src={product.image} alt={product.name} style={imgStyle} />
              </Link>

              <div style={{ padding: '20px' }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#1e293b' }}>
                  {product.name}
                </h3>
                <p style={{ fontWeight: '700', fontSize: '1.2rem', color: '#4f46e5', margin: '0 0 20px 0' }}>
                  ${product.price.toLocaleString()}
                </p>

                <button
                  onClick={() => handleAddClick(product)}
                  style={{
                    ...btnStyle,
                    backgroundColor: clickedId === product._id ? '#10b981' : '#4f46e5',
                    transform: clickedId === product._id ? 'scale(0.98)' : 'scale(1)'
                  }}
                >
                  {clickedId === product._id ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Modern Styling ---
const cardStyle = {
  backgroundColor: '#fff',
  borderRadius: '20px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
  border: '1px solid #f1f5f9',
  transition: 'transform 0.2s ease'
};

const imgStyle = {
  width: '100%',
  height: '240px',
  objectFit: 'cover',
  backgroundColor: '#f8fafc'
};

const btnStyle = {
  width: '100%',
  color: '#fff',
  border: 'none',
  padding: '14px',
  borderRadius: '12px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

export default ProductList;