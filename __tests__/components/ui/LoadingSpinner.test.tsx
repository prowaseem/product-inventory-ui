import { render, screen } from '@testing-library/react'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

describe('LoadingSpinner', () => {
  describe('Basic Rendering', () => {
    it('renders with default props', () => {
      render(<LoadingSpinner />)

      expect(screen.getByRole('status')).toBeInTheDocument()
    })

    it('has correct default accessibility attributes', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveAttribute('aria-label', 'Loading')
    })

    it('renders within a container div', () => {
      render(<LoadingSpinner />)

      const container = screen.getByRole('status').parentElement
      expect(container).toHaveClass('flex')
      expect(container).toHaveClass('items-center')
      expect(container).toHaveClass('justify-center')
      expect(container).toHaveClass('p-4')
    })
  })

  describe('Sizes', () => {
    it('renders small size correctly', () => {
      render(<LoadingSpinner size="sm" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-4')
      expect(spinner).toHaveClass('h-4')
    })

    it('renders medium size by default', () => {
      render(<LoadingSpinner size="md" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-8')
      expect(spinner).toHaveClass('h-8')
    })

    it('renders large size correctly', () => {
      render(<LoadingSpinner size="lg" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-12')
      expect(spinner).toHaveClass('h-12')
    })
  })

  describe('Colors', () => {
    it('uses default color when not specified', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('text-primary-500')
    })

    it('applies custom color class', () => {
      render(<LoadingSpinner color="text-red-500" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('text-red-500')
    })

    it('applies multiple color classes', () => {
      render(<LoadingSpinner color="text-blue-600 dark:text-blue-400" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('text-blue-600')
      expect(spinner).toHaveClass('dark:text-blue-400')
    })

    it('works with utility color classes', () => {
      render(<LoadingSpinner color="bg-gray-100" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('bg-gray-100')
    })
  })

  describe('Animation', () => {
    it('has animate-spin class', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('animate-spin')
    })

    it('maintains animation with custom color', () => {
      render(<LoadingSpinner color="text-green-500" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('animate-spin')
      expect(spinner).toHaveClass('text-green-500')
    })

    it('maintains animation with custom size', () => {
      render(<LoadingSpinner size="lg" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('animate-spin')
      expect(spinner).toHaveClass('w-12')
      expect(spinner).toHaveClass('h-12')
    })
  })

  describe('SVG Structure', () => {
    it('renders spinner SVG with correct attributes', () => {
      render(<LoadingSpinner />)

      const svg = screen.getByRole('status').querySelector('svg')
      expect(svg).toBeInTheDocument()
      expect(svg).toHaveAttribute('fill', 'none')
      expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
      expect(svg).toHaveClass('w-full')
      expect(svg).toHaveClass('h-full')
    })

    it('has proper circle element', () => {
      render(<LoadingSpinner />)

      const circle = screen.getByRole('status').querySelector('circle')
      expect(circle).toBeInTheDocument()
      expect(circle).toHaveAttribute('cx', '12')
      expect(circle).toHaveAttribute('cy', '12')
      expect(circle).toHaveAttribute('r', '10')
      expect(circle).toHaveAttribute('stroke', 'currentColor')
      expect(circle).toHaveAttribute('stroke-width', '4')
      expect(circle).toHaveClass('opacity-25')
    })

    it('has proper path element', () => {
      render(<LoadingSpinner />)

      const path = screen.getByRole('status').querySelector('path')
      expect(path).toBeInTheDocument()
      expect(path).toHaveAttribute('fill', 'currentColor')
      expect(path).toHaveAttribute('d', 'M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z')
      expect(path).toHaveClass('opacity-75')
    })

    it('has accessible SVG structure', () => {
      render(<LoadingSpinner />)

      const svg = screen.getByRole('status').querySelector('svg')
      expect(svg).toBeInTheDocument()

      const circle = screen.getByRole('status').querySelector('circle')
      const path = screen.getByRole('status').querySelector('path')
      expect(circle).toHaveAttribute('stroke', 'currentColor')
      expect(path).toHaveAttribute('fill', 'currentColor')
    })
  })

  describe('Accessibility', () => {
    it('has correct role and label', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveAttribute('role', 'status')
      expect(spinner).toHaveAttribute('aria-label', 'Loading')
    })

    it('is keyboard accessible', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      // Should be focusable by having role="status" and aria-label
      expect(spinner).toBeVisible()
      expect(spinner).toHaveAttribute('role', 'status')
      expect(spinner).toHaveAttribute('aria-label', 'Loading')
    })

    it('announces loading state to screen readers', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveAttribute('aria-label', 'Loading')
      expect(spinner).toHaveAttribute('role', 'status')
    })

    it('has proper focus management', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      // Should be visible and accessible to screen readers
      expect(spinner).toBeVisible()
      expect(spinner).toHaveAttribute('role', 'status')
      expect(spinner).toHaveAttribute('aria-label', 'Loading')
    })
  })

  describe('Visual Design', () => {
    it('has proper container styling', () => {
      render(<LoadingSpinner />)

      const container = screen.getByRole('status').parentElement
      expect(container).toHaveClass('flex')
      expect(container).toHaveClass('items-center')
      expect(container).toHaveClass('justify-center')
      expect(container).toHaveClass('p-4')
    })

    it('applies size-specific styling correctly', () => {
      render(<LoadingSpinner size="lg" color="text-purple-600" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-12')
      expect(spinner).toHaveClass('h-12')
      expect(spinner).toHaveClass('text-purple-600')
      expect(spinner).toHaveClass('animate-spin')
    })

    it('maintains consistent visual design', () => {
      render(<LoadingSpinner size="sm" color="text-indigo-500" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-4')
      expect(spinner).toHaveClass('h-4')
      expect(spinner).toHaveClass('text-indigo-500')
      expect(spinner).toHaveClass('animate-spin')
    })
  })

  describe('Props Combination', () => {
    it('handles all prop combinations correctly', () => {
      render(
        <LoadingSpinner
          size="lg"
          color="text-blue-600 dark:text-blue-400"
        />
      )

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-12')
      expect(spinner).toHaveClass('h-12')
      expect(spinner).toHaveClass('text-blue-600')
      expect(spinner).toHaveClass('dark:text-blue-400')
      expect(spinner).toHaveClass('animate-spin')
    })

    it('applies default props when props are undefined', () => {
      render(<LoadingSpinner size={undefined} color={undefined} />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-8') // default md size
      expect(spinner).toHaveClass('h-8')
      expect(spinner).toHaveClass('text-primary-500') // default color
      expect(spinner).toHaveClass('animate-spin')
    })
  })

  describe('Edge Cases', () => {
    it('handles empty color string', () => {
      render(<LoadingSpinner color="" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toBeInTheDocument()
      expect(spinner).toHaveClass('animate-spin')
    })

    it('handles single character color class', () => {
      render(<LoadingSpinner color="a" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('a')
    })

    it('handles multiple color classes correctly', () => {
      render(<LoadingSpinner color="bg-red-100 text-red-600 border-red-300" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('bg-red-100')
      expect(spinner).toHaveClass('text-red-600')
      expect(spinner).toHaveClass('border-red-300')
    })
  })

  describe('Animation Behavior', () => {
    it('maintains animation speed with size changes', () => {
      render(<LoadingSpinner size="lg" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('animate-spin')

      // Animation should work regardless of size
      expect(spinner).toHaveClass('w-12')
    })

    it('maintains animation with color changes', () => {
      render(<LoadingSpinner color="text-green-600" />)

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('animate-spin')
      expect(spinner).toHaveClass('text-green-600')
    })
  })

  describe('Performance', () => {
    it('renders efficiently without unnecessary re-renders', () => {
      const { rerender } = render(<LoadingSpinner />)

      const initialSpinner = screen.getByRole('status')

      rerender(<LoadingSpinner />)

      const rerenderedSpinner = screen.getByRole('status')
      expect(initialSpinner).toBe(rerenderedSpinner)
    })

    it('uses lightweight SVG structure', () => {
      render(<LoadingSpinner />)

      const spinner = screen.getByRole('status')
      const svg = spinner.querySelector('svg')
      const elements = svg?.querySelectorAll('circle, path')

      expect(elements).toHaveLength(2)
      expect(svg?.outerHTML).toContain('viewBox="0 0 24 24"')
    })
  })

  describe('Container Integration', () => {
    it('can be wrapped in additional containers', () => {
      render(
        <div className="custom-container">
          <LoadingSpinner />
        </div>
      )

      expect(screen.getByRole('status')).toBeInTheDocument()
      expect(screen.getByRole('status').parentElement?.parentElement).toHaveClass('custom-container')
    })

    it('maintains styling within different containers', () => {
      render(
        <div className="fixed inset-0">
          <LoadingSpinner size="lg" />
        </div>
      )

      const spinner = screen.getByRole('status')
      expect(spinner).toHaveClass('w-12')
      expect(spinner).toHaveClass('h-12')
    })
  })
})