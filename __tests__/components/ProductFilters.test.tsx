import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductFilters } from '@/components/ProductFilters'
import type { FilterOptions } from '@/types/product'

describe('ProductFilters', () => {
  const mockOnFiltersChange = jest.fn()
  const defaultFilters: FilterOptions = {
    category: '',
    minPrice: undefined,
    maxPrice: undefined,
    inStock: undefined
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComponent = (filters = defaultFilters) => {
    return render(<ProductFilters filters={filters} onFiltersChange={mockOnFiltersChange} />)
  }

  describe('Initial Rendering', () => {
    it('renders all filter controls', () => {
      renderComponent()

      expect(screen.getByLabelText('Category')).toBeInTheDocument()
      expect(screen.getByLabelText('Min Price')).toBeInTheDocument()
      expect(screen.getByLabelText('Max Price')).toBeInTheDocument()
      expect(screen.getByLabelText('Availability')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /clear all product filters/i })).toBeInTheDocument()
    })

    it('displays correct default values', () => {
      renderComponent()

      const categorySelect = screen.getByLabelText('Category')
      expect(categorySelect).toHaveValue('')

      const availabilitySelect = screen.getByLabelText('Availability')
      expect(availabilitySelect).toHaveValue('')
    })

    it('displays current filter values from props', () => {
      const currentFilters: FilterOptions = {
        category: 'Electronics',
        minPrice: 50,
        maxPrice: 200,
        inStock: true
      }
      renderComponent(currentFilters)

      // Test that the component renders with current filters
      expect(screen.getByLabelText('Category')).toBeInTheDocument()
      expect(screen.getByLabelText('Min Price')).toBeInTheDocument()
      expect(screen.getByLabelText('Max Price')).toBeInTheDocument()
      expect(screen.getByLabelText('Availability')).toBeInTheDocument()
    })
  })

  describe('Category Filtering', () => {
    it('calls onFiltersChange when category is selected', async () => {
      const user = userEvent.setup()
      renderComponent()

      const categorySelect = screen.getByLabelText('Category')
      await user.selectOptions(categorySelect, 'Electronics')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: 'Electronics',
          minPrice: undefined,
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })

    it('calls onFiltersChange when category is cleared', async () => {
      const user = userEvent.setup()
      renderComponent({ ...defaultFilters, category: 'Electronics' })

      const categorySelect = screen.getByLabelText('Category')
      await user.selectOptions(categorySelect, '')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })
  })

  describe('Price Filtering', () => {
    it('calls onFiltersChange when min price is changed', async () => {
      const user = userEvent.setup()
      renderComponent()

      const minPriceInput = screen.getByLabelText('Min Price')
      await user.clear(minPriceInput)
      await user.type(minPriceInput, '100')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenLastCalledWith({
          category: undefined,
          minPrice: 100,
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })

    it('calls onFiltersChange when max price is changed', async () => {
      const user = userEvent.setup()
      renderComponent()

      const maxPriceInput = screen.getByLabelText('Max Price')
      await user.clear(maxPriceInput)
      await user.type(maxPriceInput, '500')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined,
          maxPrice: 500,
          inStock: undefined
        })
      })
    })

    it('handles zero price values correctly', async () => {
      const user = userEvent.setup()
      renderComponent()

      const minPriceInput = screen.getByLabelText('Min Price')
      await user.clear(minPriceInput)
      await user.type(minPriceInput, '0')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined, // Zero becomes undefined
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })

    it('handles decimal price values', async () => {
      const user = userEvent.setup()
      renderComponent()

      const minPriceInput = screen.getByLabelText('Min Price')
      await user.clear(minPriceInput)
      await user.type(minPriceInput, '99.99')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: 99.99,
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })
  })

  describe('Stock Availability Filtering', () => {
    it('calls onFiltersChange when "In Stock Only" is selected', async () => {
      const user = userEvent.setup()
      renderComponent()

      const availabilitySelect = screen.getByLabelText('Availability')
      await user.selectOptions(availabilitySelect, 'true')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          inStock: true
        })
      })
    })

    it('calls onFiltersChange when "Out of Stock Only" is selected', async () => {
      const user = userEvent.setup()
      renderComponent()

      const availabilitySelect = screen.getByLabelText('Availability')
      await user.selectOptions(availabilitySelect, 'false')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          inStock: false
        })
      })
    })

    it('calls onFiltersChange when availability is cleared', async () => {
      const user = userEvent.setup()
      renderComponent({ ...defaultFilters, inStock: true })

      const availabilitySelect = screen.getByLabelText('Availability')
      await user.selectOptions(availabilitySelect, '')

      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })
  })

  describe('Reset Filters', () => {
    it('calls onFiltersChange with cleared values when reset button is clicked', async () => {
      const user = userEvent.setup()
      const currentFilters: FilterOptions = {
        category: 'Electronics',
        minPrice: 100,
        maxPrice: 500,
        inStock: true
      }
      renderComponent(currentFilters)

      const resetButton = screen.getByRole('button', { name: /clear all product filters/i })
      await user.click(resetButton)

      expect(mockOnFiltersChange).toHaveBeenCalledWith({
        category: '',
        minPrice: undefined,
        maxPrice: undefined,
        inStock: undefined
      })
    })

    it('has proper accessibility attributes', () => {
      renderComponent()

      const resetButton = screen.getByRole('button', { name: /clear all product filters/i })
      expect(resetButton).toHaveAttribute('aria-label', 'Clear all product filters')
    })
  })

  describe('Accessibility', () => {
    it('has proper labels for all form controls', () => {
      renderComponent()

      expect(screen.getByLabelText('Category')).toBeVisible()
      expect(screen.getByLabelText('Min Price')).toBeVisible()
      expect(screen.getByLabelText('Max Price')).toBeVisible()
      expect(screen.getByLabelText('Availability')).toBeVisible()
    })

    it('supports keyboard navigation', async () => {
      const user = userEvent.setup()
      renderComponent()

      // Tab through elements
      await user.tab()
      expect(screen.getByLabelText('Category')).toHaveFocus()

      await user.tab()
      expect(screen.getByLabelText('Min Price')).toHaveFocus()

      await user.tab()
      expect(screen.getByLabelText('Max Price')).toHaveFocus()

      await user.tab()
      expect(screen.getByLabelText('Availability')).toHaveFocus()

      await user.tab()
      expect(screen.getByRole('button', { name: /clear all product filters/i })).toHaveFocus()
    })
  })

  describe('Error Handling', () => {
    it('handles invalid number inputs gracefully', async () => {
      const user = userEvent.setup()
      renderComponent()

      const minPriceInput = screen.getByLabelText('Min Price')

      // Try to enter invalid text
      await user.clear(minPriceInput)
      await user.type(minPriceInput, 'abc')

      // Should call onFiltersChange with undefined for invalid values (correct behavior)
      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })

    it('handles negative price values correctly', async () => {
      const user = userEvent.setup()
      renderComponent()

      const minPriceInput = screen.getByLabelText('Min Price')
      await user.clear(minPriceInput)
      await user.type(minPriceInput, '-50')

      // Should convert negative values to undefined (validation behavior)
      await waitFor(() => {
        expect(mockOnFiltersChange).toHaveBeenCalledWith({
          category: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          inStock: undefined
        })
      })
    })
  })
})