import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CheckoutConfirmation.css';

/**
 * Checkout Confirmation page component
 * Displays order confirmation and summary after successful checkout
 */
function CheckoutConfirmation() {
  // Generate random order number for demonstration
  const orderNumber = `#TBE-2025-${Math.floor(Math.random() * 9000) + 1000}`;
  
  // Calculate estimated delivery date (5-7 days from now)
  const today = new Date();
  const deliveryStart = new Date(today);
  deliveryStart.setDate(deliveryStart.getDate() + 5);
  const deliveryEnd = new Date(today);
  deliveryEnd.setDate(deliveryEnd.getDate() + 7);
  
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="container confirmation-container">
      <div className="success-icon">
        <svg className="checkmark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
        </svg>
      </div>

      <h1 className="main-heading">Order Confirmed!</h1>
      <p className="subheading">Thank you for your purchase</p>

      <div className="order-details">
        <div className="order-number">Order Number: {orderNumber}</div>
        <div className="details-divider"></div>

        <div className="detail-row">
          <span className="detail-label">Order Total:</span>
          <span className="detail-value">$745.77</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Estimated Delivery:</span>
          <span className="detail-value">
            {formatDate(deliveryStart)} - {formatDate(deliveryEnd)}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Payment Method:</span>
          <span className="detail-value">Visa •••• 4242</span>
        </div>

        <div className="email-notice">
          A confirmation email has been sent to your email address.
        </div>
      </div>

      <div className="action-buttons">
        <Link to="/" className="btn btn-secondary">
          Continue Shopping
        </Link>
        <button className="btn btn-primary">
          Track Order
        </button>
      </div>
    </div>
  );
}

export default CheckoutConfirmation;
