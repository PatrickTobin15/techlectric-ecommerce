import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ShoppingCart.css';

/**
 * Shopping Cart page component
 * Displays cart items with quantity controls and order summary
 * Allows users to modify quantities or remove items
 */
function ShoppingCart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  /**
   * Fetch current cart contents from JSON Server
   */
  const fetchCart = async () => {
    try {
      const response = await fetch('http://localhost:3001/cart');
      const data = await response.json();
      setCartItems(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cart:', error);
      setLoading(false);
    }
  };

  /**
   * Update item quantity in cart
   * @param {number} itemId - Cart item ID
   * @param {number} newQuantity - New quantity value
   */
  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      await fetch(`http://localhost:3001/cart/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQuantity })
      });
      fetchCart();
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  /**
   * Remove item from cart
   * @param {number} itemId - Cart item ID to remove
   */
  const removeItem = async (itemId) => {
    try {
      await fetch(`http://localhost:3001/cart/${itemId}`, {
        method: 'DELETE'
      });
      fetchCart();
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  /**
   * Calculate order totals
   */
  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.13; // 13% tax
    const shipping = 0; // Free shipping
    const total = subtotal + tax + shipping;
    
    return { subtotal, tax, shipping, total };
  };

  /**
   * Handle checkout process
   * Clear cart and navigate to confirmation page
   */
  const handleCheckout = async () => {
    try {
      // Clear the cart
      for (const item of cartItems) {
        await fetch(`http://localhost:3001/cart/${item.id}`, {
          method: 'DELETE'
        });
      }
      
      window.dispatchEvent(new Event('cartUpdated'));
      navigate('/checkout-confirmation');
    } catch (error) {
      console.error('Error during checkout:', error);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading cart...</div></div>;
  }

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const { subtotal, tax, shipping, total } = calculateTotals();

  return (
    <div className="container">
      <h1 className="page-title">Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="cart-item-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="image-placeholder-small" style={{ display: 'none' }}>Image</div>
              </div>
              
              <div className="item-details">
                <div className="item-name">{item.name}</div>
                <div className="item-price">${item.price.toFixed(2)}</div>
                
                <div className="quantity-controls">
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <div className="qty-display">{item.quantity}</div>
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="item-actions">
                <div className="item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button 
                  className="remove-btn" 
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <div className="summary-title">Order Summary</div>
          <div className="summary-divider"></div>

          <div className="summary-row">
            <span className="summary-label">Subtotal</span>
            <span className="summary-value">${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Tax (13%)</span>
            <span className="summary-value">${tax.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Shipping</span>
            <span className="summary-value free">FREE</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
