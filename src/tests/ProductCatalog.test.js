import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductCatalog from '../pages/ProductCatalog';

/**
 * Unit tests for ProductCatalog component
 * Tests fetching and rendering of product list
 */
describe('ProductCatalog', () => {
  beforeEach(() => {
    // Mock fetch for testing
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([
          { id: 1, name: 'Product 1', price: 99.99 },
          { id: 2, name: 'Product 2', price: 149.99 }
        ])
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders page title and subtitle', () => {
    render(
      <BrowserRouter>
        <ProductCatalog />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Browse Our Products')).toBeInTheDocument();
    expect(screen.getByText('Quality electronics at great prices')).toBeInTheDocument();
  });

  test('displays loading state initially', () => {
    render(
      <BrowserRouter>
        <ProductCatalog />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Loading products...')).toBeInTheDocument();
  });

  test('fetches and displays products', async () => {
    render(
      <BrowserRouter>
        <ProductCatalog />
      </BrowserRouter>
    );
    
    await waitFor(() => {
      expect(screen.getByText('Product 1')).toBeInTheDocument();
      expect(screen.getByText('Product 2')).toBeInTheDocument();
    });
  });
});
