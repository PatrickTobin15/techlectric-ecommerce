import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import '../styles/ProductCatalog.css';

/**
 * Product Catalog page component
 * Displays all products in a grid layout retrieved from mock API
 */
function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  /**
   * Fetch all products from JSON Server API
   */
  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:3001/products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading products...</div></div>;
  }

  if (error) {
    return <div className="container"><div className="error">Error: {error}</div></div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Browse Our Products</h1>
        <p className="page-subtitle">Quality electronics at great prices</p>
      </div>
      
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductCatalog;
