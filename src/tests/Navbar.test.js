import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';

/**
 * Unit tests for Navbar component
 * Tests rendering of navigation links and branding
 */
describe('Navbar', () => {
  test('renders brand name', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Techlectric Electronics')).toBeInTheDocument();
  });

  test('renders all navigation links', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Cart')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
  });

  test('brand logo links to home page', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );
    
    const brandLink = screen.getByText('Techlectric Electronics');
    expect(brandLink).toHaveAttribute('href', '/');
  });
});
