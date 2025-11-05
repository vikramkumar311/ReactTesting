import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Counter from '../components/Counter'

describe('Counter Component', () => {
  it('renders the heading "Counter App"', () => {
    render(<Counter />)
    const heading = screen.getByRole('heading', { name: /counter app/i })
    expect(heading).toBeInTheDocument()
  })

  it('displays initial count value of 0', () => {
    render(<Counter />)
    const countValue = screen.getByTestId('count-value')
    expect(countValue).toHaveTextContent('0')
  })

  it('increments count when increment button is clicked', () => {
    render(<Counter />)
    const incrementButton = screen.getByTestId('increment-button')
    const countValue = screen.getByTestId('count-value')
    
    fireEvent.click(incrementButton)
    expect(countValue).toHaveTextContent('1')
    
    fireEvent.click(incrementButton)
    expect(countValue).toHaveTextContent('2')
  })

  it('decrements count when decrement button is clicked', () => {
    render(<Counter />)
    const decrementButton = screen.getByTestId('decrement-button')
    const countValue = screen.getByTestId('count-value')
    
    fireEvent.click(decrementButton)
    expect(countValue).toHaveTextContent('-1')
    
    fireEvent.click(decrementButton)
    expect(countValue).toHaveTextContent('-2')
  })

  it('can increment and decrement from any value', () => {
    render(<Counter />)
    const incrementButton = screen.getByTestId('increment-button')
    const decrementButton = screen.getByTestId('decrement-button')
    const countValue = screen.getByTestId('count-value')
    
    // Increment to 3
    fireEvent.click(incrementButton)
    fireEvent.click(incrementButton)
    fireEvent.click(incrementButton)
    expect(countValue).toHaveTextContent('3')
    
    // Decrement to 1
    fireEvent.click(decrementButton)
    fireEvent.click(decrementButton)
    expect(countValue).toHaveTextContent('1')
  })
})
