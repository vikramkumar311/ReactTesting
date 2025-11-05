import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import LoginForm from '../components/LoginForm'

describe('LoginForm Component', () => {
  it('renders the form correctly', () => {
    render(<LoginForm />)
    
    // Check if heading is present
    const heading = screen.getByRole('heading', { name: /login form app/i })
    expect(heading).toBeInTheDocument()
    
    // Check if form elements are present
    const emailInput = screen.getByTestId('email-input')
    const passwordInput = screen.getByTestId('password-input')
    const loginButton = screen.getByTestId('login-button')
    
    expect(emailInput).toBeInTheDocument()
    expect(passwordInput).toBeInTheDocument()
    expect(loginButton).toBeInTheDocument()
  })

  it('allows typing in email input', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const emailInput = screen.getByTestId('email-input')
    
    await user.type(emailInput, 'test@example.com')
    expect(emailInput).toHaveValue('test@example.com')
  })

  it('allows typing in password input', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const passwordInput = screen.getByTestId('password-input')
    
    await user.type(passwordInput, 'password123')
    expect(passwordInput).toHaveValue('password123')
  })

  it('shows welcome message after form submission', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const emailInput = screen.getByTestId('email-input')
    const passwordInput = screen.getByTestId('password-input')
    const loginButton = screen.getByTestId('login-button')
    
    // Fill in the form
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'password123')
    
    // Submit the form
    await user.click(loginButton)
    
    // Check if welcome message appears
    const welcomeMessage = screen.getByTestId('welcome-message')
    expect(welcomeMessage).toBeInTheDocument()
    expect(welcomeMessage).toHaveTextContent('Welcome, john@example.com')
  })

  it('does not show welcome message if email is empty', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const passwordInput = screen.getByTestId('password-input')
    const loginButton = screen.getByTestId('login-button')
    
    // Fill only password
    await user.type(passwordInput, 'password123')
    
    // Submit the form
    await user.click(loginButton)
    
    // Welcome message should not appear
    const welcomeMessage = screen.queryByTestId('welcome-message')
    expect(welcomeMessage).not.toBeInTheDocument()
  })

  it('does not show welcome message if password is empty', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const emailInput = screen.getByTestId('email-input')
    const loginButton = screen.getByTestId('login-button')
    
    // Fill only email
    await user.type(emailInput, 'john@example.com')
    
    // Submit the form
    await user.click(loginButton)
    
    // Welcome message should not appear
    const welcomeMessage = screen.queryByTestId('welcome-message')
    expect(welcomeMessage).not.toBeInTheDocument()
  })
})
