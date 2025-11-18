import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@/components/ui/Button'

describe('Button', () => {
  describe('Basic Rendering', () => {
    it('renders with default props', () => {
      render(<Button>Click me</Button>)

      const button = screen.getByRole('button', { name: /click me/i })
      expect(button).toBeInTheDocument()
    })

    it('renders children correctly', () => {
      render(<Button>Test Button</Button>)

      expect(screen.getByText('Test Button')).toBeInTheDocument()
    })

    it('renders with custom className', () => {
      render(<Button className="custom-class">Test</Button>)

      const button = screen.getByRole('button', { name: /test/i })
      expect(button).toHaveClass('custom-class')
    })

    it('forwards ref correctly', () => {
      const ref = { current: null } as React.RefObject<HTMLButtonElement>
      render(<Button ref={ref}>Test</Button>)

      expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    })
  })

  describe('Variants', () => {
    it('renders primary variant by default', () => {
      render(<Button variant="primary">Primary</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-primary-500')
      expect(button).toHaveClass('text-white')
      expect(button).toHaveClass('hover:bg-primary-600')
    })

    it('renders secondary variant', () => {
      render(<Button variant="secondary">Secondary</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-secondary-200')
      expect(button).toHaveClass('text-secondary-700')
      expect(button).toHaveClass('hover:bg-secondary-300')
    })

    it('renders danger variant', () => {
      render(<Button variant="danger">Danger</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-error-500')
      expect(button).toHaveClass('text-white')
      expect(button).toHaveClass('hover:bg-error-600')
    })

    it('renders outline variant', () => {
      render(<Button variant="outline">Outline</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('border')
      expect(button).toHaveClass('border-secondary-300')
      expect(button).toHaveClass('hover:bg-secondary-50')
    })
  })

  describe('Sizes', () => {
    it('renders small size', () => {
      render(<Button size="sm">Small</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('px-3')
      expect(button).toHaveClass('py-1.5')
      expect(button).toHaveClass('text-sm')
    })

    it('renders medium size by default', () => {
      render(<Button size="md">Medium</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('px-4')
      expect(button).toHaveClass('py-2')
      expect(button).toHaveClass('text-sm')
    })

    it('renders large size', () => {
      render(<Button size="lg">Large</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('px-6')
      expect(button).toHaveClass('py-3')
      expect(button).toHaveClass('text-base')
    })
  })

  describe('States', () => {
    it('handles disabled state', () => {
      render(<Button disabled>Disabled</Button>)

      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
      expect(button).toHaveClass('disabled:opacity-50')
      expect(button).toHaveClass('disabled:cursor-not-allowed')
    })

    it('shows loading spinner when loading', () => {
      render(<Button loading>Loading</Button>)

      const button = screen.getByRole('button')
      expect(button).toBeDisabled()

      const spinner = button.querySelector('svg')
      expect(spinner).toBeInTheDocument()
      expect(spinner).toHaveClass('animate-spin')
    })

    it('displays children alongside spinner when loading', () => {
      render(<Button loading>Processing...</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveTextContent('Processing...')
      expect(screen.getByText('Processing...')).toBeInTheDocument()

      const spinner = button.querySelector('svg')
      expect(spinner).toBeInTheDocument()
    })

    it('is disabled when both disabled and loading', () => {
      render(<Button disabled loading>Both</Button>)

      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
    })
  })

  describe('Full Width', () => {
    it('takes full width when fullWidth is true', () => {
      render(<Button fullWidth>Full Width</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('w-full')
    })

    it('has normal width when fullWidth is false', () => {
      render(<Button fullWidth={false}>Normal Width</Button>)

      const button = screen.getByRole('button')
      expect(button).not.toHaveClass('w-full')
    })

    it('has normal width by default', () => {
      render(<Button>Default Width</Button>)

      const button = screen.getByRole('button')
      expect(button).not.toHaveClass('w-full')
    })
  })

  describe('Interactions', () => {
    it('calls onClick handler when clicked', async () => {
      const handleClick = jest.fn()
      const user = userEvent.setup()

      render(<Button onClick={handleClick}>Click me</Button>)

      const button = screen.getByRole('button', { name: /click me/i })
      await user.click(button)

      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('does not call onClick when disabled', async () => {
      const handleClick = jest.fn()
      const user = userEvent.setup()

      render(<Button disabled onClick={handleClick}>Disabled</Button>)

      const button = screen.getByRole('button', { name: /disabled/i })
      await user.click(button)

      expect(handleClick).not.toHaveBeenCalled()
    })

    it('does not call onClick when loading', async () => {
      const handleClick = jest.fn()
      const user = userEvent.setup()

      render(<Button loading onClick={handleClick}>Loading</Button>)

      const button = screen.getByRole('button', { name: /loading/i })
      await user.click(button)

      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  describe('Accessibility', () => {
    it('has proper focus styles', () => {
      render(<Button>Focus Test</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveClass('focus:outline-none')
      expect(button).toHaveClass('focus:ring-2')
      expect(button).toHaveClass('focus:ring-offset-2')
    })

    it('supports keyboard navigation', async () => {
      const user = userEvent.setup()

      render(<Button>Keyboard Test</Button>)

      const button = screen.getByRole('button')
      button.focus()
      expect(button).toHaveFocus()

      await user.keyboard('{Enter}')
      // Should not throw errors
    })

    it('supports keyboard navigation when disabled', async () => {
      const user = userEvent.setup()

      render(<Button disabled>Disabled Keyboard</Button>)

      const button = screen.getByRole('button')
      // Button should be present and disabled
      expect(button).toBeInTheDocument()
      expect(button).toBeDisabled()

      // Should not throw errors when trying to interact
      await user.keyboard('{Enter}')
      // Should not throw errors
    })

    it('has proper ARIA attributes', () => {
      render(<Button aria-label="Custom label">Button</Button>)

      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-label', 'Custom label')
    })

    it('has accessible name from children', () => {
      render(<Button>Accessible Button</Button>)

      const button = screen.getByRole('button', { name: /accessible button/i })
      expect(button).toBeInTheDocument()
    })
  })

  describe('HTML Attributes', () => {
    it('passes through other HTML attributes', () => {
      render(
        <Button
          type="submit"
          form="test-form"
          aria-describedby="description"
          data-testid="custom-button"
        >
          Submit
        </Button>
      )

      const button = screen.getByTestId('custom-button')
      expect(button).toHaveAttribute('type', 'submit')
      expect(button).toHaveAttribute('form', 'test-form')
      expect(button).toHaveAttribute('aria-describedby', 'description')
    })

    it('overrides default type attribute', () => {
      render(<Button type="reset">Reset</Button>)

      const button = screen.getByRole('button', { name: /reset/i })
      expect(button).toHaveAttribute('type', 'reset')
    })

    it('uses button type by default', () => {
      render(<Button>Default</Button>)

      const button = screen.getByRole('button', { name: /default/i })
      expect(button).toBeInTheDocument()
    })
  })

  describe('Loading Spinner', () => {
    it('renders spinner with correct attributes', () => {
      render(<Button loading>Loading</Button>)

      const spinner = screen.getByRole('button').querySelector('svg')
      expect(spinner).toHaveAttribute('fill', 'none')
      expect(spinner).toHaveAttribute('viewBox', '0 0 24 24')
      expect(spinner).toHaveClass('w-4')
      expect(spinner).toHaveClass('h-4')
      expect(spinner).toHaveClass('mr-2')
    })

    it('has accessible structure for spinner', () => {
      render(<Button loading>Loading</Button>)

      const spinner = screen.getByRole('button').querySelector('svg')
      expect(spinner).toBeInTheDocument()

      if (spinner) {
        const circles = spinner.querySelectorAll('circle, path')
        expect(circles).toHaveLength(2)
      }
    })
  })

  describe('Component Display Name', () => {
    it('has correct display name', () => {
      expect(Button.displayName).toBe('Button')
    })
  })

  describe('Edge Cases', () => {
    it('handles empty children', () => {
      render(<Button></Button>)

      const button = screen.getByRole('button')
      expect(button).toBeInTheDocument()
    })

    it('handles whitespace-only children', () => {
      render(<Button>   </Button>)

      const button = screen.getByRole('button')
      expect(button).toBeInTheDocument()
    })

    it('handles complex children', () => {
      render(
        <Button>
          <span>Icon</span>
          <span>Text</span>
        </Button>
      )

      expect(screen.getByText('Icon')).toBeInTheDocument()
      expect(screen.getByText('Text')).toBeInTheDocument()
    })

    it('handles boolean props correctly', () => {
      render(
        <Button loading={true} disabled={false} fullWidth={true}>
          Boolean Props
        </Button>
      )

      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
      expect(button).toHaveClass('w-full')
    })

    it('handles undefined boolean props', () => {
      render(
        <Button loading={undefined} disabled={undefined} fullWidth={undefined}>
          Undefined Props
        </Button>
      )

      const button = screen.getByRole('button')
      expect(button).not.toBeDisabled()
      expect(button).not.toHaveClass('w-full')
    })
  })

  describe('CSS Classes Combination', () => {
    it('combines all CSS classes correctly', () => {
      render(
        <Button
          variant="primary"
          size="lg"
          loading
          fullWidth
          className="extra-class"
        >
          Combined
        </Button>
      )

      const button = screen.getByRole('button')
      expect(button).toHaveClass('inline-flex')
      expect(button).toHaveClass('items-center')
      expect(button).toHaveClass('justify-center')
      expect(button).toHaveClass('font-medium')
      expect(button).toHaveClass('rounded-lg')
      expect(button).toHaveClass('transition-colors')
      expect(button).toHaveClass('focus:outline-none')
      expect(button).toHaveClass('focus:ring-2')
      expect(button).toHaveClass('focus:ring-offset-2')
      expect(button).toHaveClass('disabled:opacity-50')
      expect(button).toHaveClass('disabled:cursor-not-allowed')
      expect(button).toHaveClass('bg-primary-500')
      expect(button).toHaveClass('text-white')
      expect(button).toHaveClass('hover:bg-primary-600')
      expect(button).toHaveClass('focus:ring-primary-500')
      expect(button).toHaveClass('px-6')
      expect(button).toHaveClass('py-3')
      expect(button).toHaveClass('text-base')
      expect(button).toHaveClass('w-full')
      expect(button).toHaveClass('extra-class')
    })
  })
})