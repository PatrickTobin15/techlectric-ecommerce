import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/ProductDetail.css';

/**
 * Product Detail page component
 * Displays comprehensive information for a single product
 * Includes add to cart functionality
 */
function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedMessage, setAddedMessage] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  /**
   * Fetch specific product by ID from JSON Server API
   */
  const fetchProduct = async () => {
    try {
      const response = await fetch(`http://localhost:3001/products/${id}`);
      if (!response.ok) {
        throw new Error('Product not found');
      }
      const data = await response.json();
      setProduct(data);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  /**
   * Add product to cart via POST request to JSON Server
   * If product already in cart, update quantity
   */
  const handleAddToCart = async () => {
    setAddingToCart(true);
    try {
      // Check if product already in cart
      const cartResponse = await fetch('http://localhost:3001/cart');
      const cartItems = await cartResponse.json();
      const existingItem = cartItems.find(item => item.productId === product.id);

      if (existingItem) {
        // Update quantity if already in cart
        await fetch(`http://localhost:3001/cart/${existingItem.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ quantity: existingItem.quantity + 1 })
        });
      } else {
        // Add new item to cart
        await fetch('http://localhost:3001/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
          })
        });
      }

      // Dispatch custom event to update cart count in navbar
      window.dispatchEvent(new Event('cartUpdated'));
      
      setAddedMessage('✓ Added to cart!');
      setTimeout(() => setAddedMessage(''), 3000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      setAddedMessage('Error adding to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading product...</div></div>;
  }

  if (error) {
    return <div className="container"><div className="error">Error: {error}</div></div>;
  }

  if (!product) {
    return <div className="container"><div className="error">Product not found</div></div>;
  }

  return (
    <div className="container">
      <div className="product-detail">
        <div className="product-image-large">
          <img 
            src={product.image} 
            alt={product.name}
            className="product-img-large"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="image-placeholder-large" style={{ display: 'none' }}>Product Image</div>
        </div>

        <div className="product-info-section">
          <div className="product-category">{product.category} | {product.series}</div>
          <h1 className="product-title">{product.name}</h1>
          <div className="product-price-large">${product.price.toFixed(2)}</div>

          <h2 className="section-header">Description</h2>
          <p className="product-description">{product.description}</p>

          <h2 className="section-header">Specifications</h2>
          <ul className="specifications">
            {Object.entries(product.specifications).map(([key, value]) => (
              <li key={key}>
                <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong> {value}
              </li>
            ))}
          </ul>

          <div className="stock-badge">
            In Stock: {product.stock} units available
          </div>

          <button 
            className="btn btn-success" 
            onClick={handleAddToCart}
            disabled={addingToCart}
          >
            {addingToCart ? 'Adding...' : 'Add to Cart'}
          </button>
          
          {addedMessage && <div className="added-message">{addedMessage}</div>}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
