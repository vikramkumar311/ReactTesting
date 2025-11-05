import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App Component', () => {
  it('renders the main heading', () => {
    render(<App />)
    const heading = screen.getByRole('heading', { name: /react testing library demo/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders navigation buttons', () => {
    render(<App />)
    
    const counterButton = screen.getByRole('button', { name: /counter app/i })
    const loginButton = screen.getByRole('button', { name: /login form/i })
    const todoButton = screen.getByRole('button', { name: /todo app/i })
    
    expect(counterButton).toBeInTheDocument()
    expect(loginButton).toBeInTheDocument()
    expect(todoButton).toBeInTheDocument()
  })

  it('shows Counter component by default', () => {
    render(<App />)
    
    const counterHeading = screen.getByRole('heading', { name: /counter app/i })
    expect(counterHeading).toBeInTheDocument()
    
    const counterButton = screen.getByRole('button', { name: /counter app/i })
    expect(counterButton).toHaveClass('active')
  })

  it('switches to Login Form when login button is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    const loginButton = screen.getByRole('button', { name: /login form/i })
    await user.click(loginButton)
    
    const loginHeading = screen.getByRole('heading', { name: /login form app/i })
    expect(loginHeading).toBeInTheDocument()
    expect(loginButton).toHaveClass('active')
  })

  it('switches to Todo App when todo button is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    const todoButton = screen.getByRole('button', { name: /todo app/i })
    await user.click(todoButton)
    
    const todoHeading = screen.getByRole('heading', { name: /todo app/i })
    expect(todoHeading).toBeInTheDocument()
    expect(todoButton).toHaveClass('active')
  })

  it('can navigate between different components', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    // Start with Counter (default)
    expect(screen.getByRole('heading', { name: /counter app/i })).toBeInTheDocument()
    
    // Switch to Login Form
    const loginButton = screen.getByRole('button', { name: /login form/i })
    await user.click(loginButton)
    expect(screen.getByRole('heading', { name: /login form app/i })).toBeInTheDocument()
    
    // Switch to Todo App
    const todoButton = screen.getByRole('button', { name: /todo app/i })
    await user.click(todoButton)
    expect(screen.getByRole('heading', { name: /todo app/i })).toBeInTheDocument()
    
    // Switch back to Counter
    const counterButton = screen.getByRole('button', { name: /counter app/i })
    await user.click(counterButton)
    expect(screen.getByRole('heading', { name: /counter app/i })).toBeInTheDocument()
  })
})
