import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ProductCard.css';

/**
 * Product card component for displaying product information in grid
 * @param {Object} product - Product data object
 */
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-img"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className="image-placeholder" style={{ display: 'none' }}>Product Image</div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <Link to={`/product/${product.id}`} className="btn btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
