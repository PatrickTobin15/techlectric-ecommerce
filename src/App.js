import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductCatalog from './pages/ProductCatalog';
import ProductDetail from './pages/ProductDetail';
import ShoppingCart from './pages/ShoppingCart';
import CheckoutConfirmation from './pages/CheckoutConfirmation';
import './styles/App.css';

/**
 * This is for the main app component
 * This creates the reactions between the 4 different pages
 */
function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<ProductCatalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<ShoppingCart />} />
          <Route path="/checkout-confirmation" element={<CheckoutConfirmation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
