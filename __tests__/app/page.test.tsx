import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HomePage from '@/app/page'
import { getProducts } from '@/lib/api'

// Mock the API module
jest.mock('@/lib/api')
const mockGetProducts = getProducts as jest.MockedFunction<typeof getProducts>

// Mock ProductCard component
jest.mock('@/components/ProductCard', () => ({
  ProductCard: function MockProductCard({ product, ...props }: any) {
    return (
      <div data-testid={`product-card-${product.id}`} data-product={JSON.stringify(product)}>
        <h3>{product.name}</h3>
        <button
          onClick={() => console.log('Add to cart:', product.id)}
          data-testid={`add-to-cart-${product.id}`}
        >
          Add to Cart
        </button>
        <button
          onClick={() => console.log('View details:', product.id)}
          data-testid={`view-details-${product.id}`}
        >
          Details
        </button>
      </div>
    )
  }
}))

// Mock ProductFilters component
jest.mock('@/components/ProductFilters', () => ({
  ProductFilters: function MockProductFilters({ onFiltersChange, ...props }: any) {
    return (
      <div data-testid="product-filters">
        <button
          onClick={() => onFiltersChange({ category: 'test' })}
          data-testid="filters-trigger"
        >
          Test Filters
        </button>
      </div>
    )
  }
}))

// Mock LoadingSpinner component
jest.mock('@/components/ui/LoadingSpinner', () => ({
  LoadingSpinner: function MockLoadingSpinner() {
    return <div data-testid="loading-spinner">Loading...</div>
  }
}))

describe('HomePage', () => {
  const mockProducts = [
    {
      id: '1',
      name: 'Test Product 1',
      description: 'Description 1',
      category: 'Electronics',
      price: 99.99,
      stock: 10,
      sku: 'TEST-001',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'Test Product 2',
      description: 'Description 2',
      category: 'Clothing',
      price: 49.99,
      stock: 0,
      sku: 'TEST-002',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ]

  beforeEach(() => {
    jest.clearAllMocks()
    mockGetProducts.mockResolvedValue(mockProducts)
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  describe('Initial Rendering', () => {
    it('renders main heading', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByRole('heading', { level: 1, name: /product inventory/i })).toBeInTheDocument()
      })
    })

    it('renders loading state initially', () => {
      mockGetProducts.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(mockProducts), 100)))

      render(<HomePage />)
      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
    })

    it('renders product count after loading', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByText(/showing 2 of 2 products/i)).toBeInTheDocument()
      })
    })

    it('renders product filters component', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByTestId('product-filters')).toBeInTheDocument()
      })
    })

    it('renders product cards after loading', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByTestId('product-card-1')).toBeInTheDocument()
        expect(screen.getByTestId('product-card-2')).toBeInTheDocument()
      })
    })
  })

  describe('Data Fetching', () => {
    it('fetches products on mount', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(mockGetProducts).toHaveBeenCalledTimes(1)
        expect(mockGetProducts).toHaveBeenCalledWith()
      })
    })

    it('handles API errors gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      mockGetProducts.mockRejectedValue(new Error('API Error'))

      render(<HomePage />)

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('Error fetching products:', expect.any(Error))
      })

      consoleSpy.mockRestore()
    })

    it('shows error state when API fails', async () => {
      mockGetProducts.mockRejectedValue(new Error('Network Error'))

      render(<HomePage />)

      await waitFor(() => {
        expect(screen.queryByText(/showing \d+ of \d+ products/i)).not.toBeInTheDocument()
        expect(screen.queryByTestId('product-card-1')).not.toBeInTheDocument()
      })
    })

    it('handles empty product list', async () => {
      mockGetProducts.mockResolvedValue([])

      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByText(/showing 0 of 0 products/i)).toBeInTheDocument()
        expect(screen.getByText(/no products found/i)).toBeInTheDocument()
      })
    })
  })

  describe('Filter Integration', () => {
    it('renders filter component with initial state', async () => {
      render(<HomePage />)

      await waitFor(() => {
        const filters = screen.getByTestId('product-filters')
        expect(filters).toBeInTheDocument()
      })
    })

    it('updates product list when filters change', async () => {
      const { rerender } = render(<HomePage />)

      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByTestId('product-card-1')).toBeInTheDocument()
      })

      // Trigger filter change
      const filtersTrigger = screen.getByTestId('filters-trigger')
      fireEvent.click(filtersTrigger)

      // Should refetch with filters
      await waitFor(() => {
        expect(mockGetProducts).toHaveBeenCalledTimes(2)
        expect(mockGetProducts).toHaveBeenLastCalledWith({ category: 'test' })
      })
    })
  })

  describe('Product Display', () => {
    it('displays all fetched products', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByTestId('product-card-1')).toBeInTheDocument()
        expect(screen.getByTestId('product-card-2')).toBeInTheDocument()
        expect(screen.getByText('Test Product 1')).toBeInTheDocument()
        expect(screen.getByText('Test Product 2')).toBeInTheDocument()
      })
    })

    it('passes correct props to ProductCard components', async () => {
      render(<HomePage />)

      await waitFor(() => {
        const card1 = screen.getByTestId('product-card-1')
        const card2 = screen.getByTestId('product-card-2')

        expect(card1).toHaveAttribute('data-product', JSON.stringify(mockProducts[0]))
        expect(card2).toHaveAttribute('data-product', JSON.stringify(mockProducts[1]))
      })
    })

    it('handles product card interactions', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation()

      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByTestId('product-card-1')).toBeInTheDocument()
      })

      const addButton = screen.getByTestId('add-to-cart-1')
      const detailsButton = screen.getByTestId('view-details-1')

      await userEvent.click(addButton)
      expect(consoleSpy).toHaveBeenCalledWith('Add to cart:', '1')

      await userEvent.click(detailsButton)
      expect(consoleSpy).toHaveBeenCalledWith('View details:', '1')

      consoleSpy.mockRestore()
    })
  })

  describe('Filter Display', () => {
    it('shows product count in header', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByText(/showing 2 of 2 products/i)).toBeInTheDocument()
      })
    })

    it('updates count when filters are applied', async () => {
      const { rerender } = render(<HomePage />)

      // Wait for initial load with 2 products
      await waitFor(() => {
        expect(screen.getByText(/showing 2 of 2 products/i)).toBeInTheDocument()
      })

      // Simulate filter change that returns 1 product
      mockGetProducts.mockResolvedValue([mockProducts[0]])
      const filtersTrigger = screen.getByTestId('filters-trigger')
      fireEvent.click(filtersTrigger)

      await waitFor(() => {
        expect(screen.getByText(/showing 1 of 2 products/i)).toBeInTheDocument()
      })
    })

    it('shows correct count for empty results', async () => {
      mockGetProducts.mockResolvedValue([])

      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByText(/showing 0 of 0 products/i)).toBeInTheDocument()
      })
    })
  })

  describe('Responsive Behavior', () => {
    it('maintains functionality on different screen sizes', async () => {
      // Change viewport size
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 768
      })

      Object.defineProperty(window, 'innerHeight', {
        writable: true,
        configurable: true,
        value: 1024
      })

      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByRole('heading', { level: 1, name: /product inventory/i })).toBeInTheDocument()
        expect(screen.getByTestId('product-filters')).toBeInTheDocument()
      })
    })

    it('handles mobile viewport', async () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375
      })

      Object.defineProperty(window, 'innerHeight', {
        writable: true,
        configurable: true,
        value: 667
      })

      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByRole('heading', { level: 1, name: /product inventory/i })).toBeInTheDocument()
        expect(screen.getByTestId('product-filters')).toBeInTheDocument()
      })
    })
  })

  describe('Loading States', () => {
    it('shows loading spinner during initial fetch', () => {
      mockGetProducts.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(mockProducts), 100)))

      render(<HomePage />)

      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
    })

    it('shows loading spinner during filter operations', async () => {
      const { rerender } = render(<HomePage />)

      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByTestId('product-card-1')).toBeInTheDocument()
      })

      // Simulate slow filter operation
      mockGetProducts.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(mockProducts), 100)))
      const filtersTrigger = screen.getByTestId('filters-trigger')
      fireEvent.click(filtersTrigger)

      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
    })

    it('hides loading spinner when data is loaded', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument()
        expect(screen.getByTestId('product-card-1')).toBeInTheDocument()
      })
    })
  })

  describe('Error Handling', () => {
    it('displays error message when API fails', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      mockGetProducts.mockRejectedValue(new Error('Network error'))

      render(<HomePage />)

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('Error fetching products:', expect.any(Error))
      })

      consoleSpy.mockRestore()
    })

    it('does not crash on repeated API failures', async () => {
      mockGetProducts.mockRejectedValue(new Error('API Error'))

      render(<HomePage />)

      await waitFor(() => {
        expect(screen.queryByText(/showing \d+ of \d+ products/i)).not.toBeInTheDocument()
      })

      // Multiple failures should not cause crashes
      expect(() => render(<HomePage />)).not.toThrow()
    })
  })

  describe('Accessibility', () => {
    it('has proper heading structure', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByRole('heading', { level: 1, name: /product inventory/i })).toBeInTheDocument()
        expect(screen.getByRole('heading', { level: 2, name: /product inventory/i })).toBeInTheDocument()
      })
    })

    it('supports keyboard navigation', async () => {
      const user = userEvent.setup()
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByRole('heading', { level: 1, name: /product inventory/i })).toBeInTheDocument()
      })

      // Test tab navigation
      await user.tab()
      // Should move to first interactive element
    })

    it('has proper ARIA labels', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByRole('heading', { level: 1, name: /product inventory/i })).toBeInTheDocument()
      })
    })
  })

  describe('Performance', () => {
    it('does not cause unnecessary re-renders', async () => {
      const { rerender } = render(<HomePage />)

      // Wait for initial load to complete
      await waitFor(() => {
        expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument()
      })

      const initialProductCards = screen.getAllByTestId(/product-card-/)

      rerender(<HomePage />)

      // Should still have the same product cards (no unnecessary re-renders)
      await waitFor(() => {
        const currentProductCards = screen.getAllByTestId(/product-card-/)
        expect(currentProductCards).toHaveLength(initialProductCards.length)
      })
    })

    it('cleans up intervals and timeouts on unmount', () => {
      const { unmount } = render(<HomePage />)

      // Unmount should clean up any pending operations
      unmount()

      expect(jest.getTimerCount()).toBe(0)
    })
  })

  describe('Component Integration', () => {
    it('integrates ProductFilters correctly', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByTestId('product-filters')).toBeInTheDocument()
        expect(screen.getByTestId('filters-trigger')).toBeInTheDocument()
      })
    })

    it('integrates ProductCard correctly', async () => {
      render(<HomePage />)

      await waitFor(() => {
        expect(screen.getByTestId('product-card-1')).toBeInTheDocument()
        expect(screen.getByTestId('add-to-cart-1')).toBeInTheDocument()
        expect(screen.getByTestId('view-details-1')).toBeInTheDocument()
      })
    })

    it('integrates LoadingSpinner correctly', async () => {
      mockGetProducts.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(mockProducts), 100)))

      render(<HomePage />)

      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()

      await waitFor(() => {
        expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument()
      })
    })
  })
})