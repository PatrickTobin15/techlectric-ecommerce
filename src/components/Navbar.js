import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

/**
 * Navigation bar component
 * Displays site branding, navigation links, and cart item count
 */
function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  // Fetch cart count on component mount and when cart updates
  useEffect(() => {
    fetchCartCount();
    // Listen for custom cart update events
    window.addEventListener('cartUpdated', fetchCartCount);
    return () => window.removeEventListener('cartUpdated', fetchCartCount);
  }, []);

  const fetchCartCount = async () => {
    try {
      const response = await fetch('http://localhost:3001/cart');
      const cartItems = await response.json();
      const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalCount);
    } catch (error) {
      console.error('Error fetching cart count:', error);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Techlectric Electronics
      </Link>
      <div className="navbar-links">
        <Link to="/">Products</Link>
        <Link to="/cart" className="cart-link">
          Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        <Link to="/">About</Link>
        <svg className="cart-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
      </div>
    </nav>
  );
}

export default Navbar;
