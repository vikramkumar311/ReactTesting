import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import Counter from '../components/Counter'
import LoginForm from '../components/LoginForm'
import TodoApp from '../components/TodoApp'

describe('Integration Tests', () => {
  describe('Counter Integration', () => {
    it('handles rapid clicking correctly', async () => {
      const user = userEvent.setup()
      render(<Counter />)
      
      const incrementButton = screen.getByTestId('increment-button')
      const countValue = screen.getByTestId('count-value')
      
      // Rapidly click increment button multiple times
      for (let i = 0; i < 10; i++) {
        await user.click(incrementButton)
      }
      
      expect(countValue).toHaveTextContent('10')
    })

    it('can go to negative numbers', async () => {
      const user = userEvent.setup()
      render(<Counter />)
      
      const decrementButton = screen.getByTestId('decrement-button')
      const countValue = screen.getByTestId('count-value')
      
      // Click decrement 5 times to get to -5
      for (let i = 0; i < 5; i++) {
        await user.click(decrementButton)
      }
      
      expect(countValue).toHaveTextContent('-5')
    })
  })

  describe('LoginForm Integration', () => {
    it('maintains input values when switching between fields', async () => {
      const user = userEvent.setup()
      render(<LoginForm />)
      
      const emailInput = screen.getByTestId('email-input')
      const passwordInput = screen.getByTestId('password-input')
      
      // Type in email
      await user.type(emailInput, 'user@test.com')
      
      // Switch to password field and type
      await user.click(passwordInput)
      await user.type(passwordInput, 'secretpassword')
      
      // Switch back to email and verify it's still there
      await user.click(emailInput)
      expect(emailInput).toHaveValue('user@test.com')
      expect(passwordInput).toHaveValue('secretpassword')
    })

    it('displays correct email in welcome message', async () => {
      const user = userEvent.setup()
      render(<LoginForm />)
      
      const emailInput = screen.getByTestId('email-input')
      const passwordInput = screen.getByTestId('password-input')
      const loginButton = screen.getByTestId('login-button')
      
      // Test with a specific email
      await user.type(emailInput, 'test.user@company.com')
      await user.type(passwordInput, 'password123')
      await user.click(loginButton)
      
      const welcomeMessage = screen.getByTestId('welcome-message')
      expect(welcomeMessage).toHaveTextContent('Welcome, test.user@company.com')
      expect(welcomeMessage).not.toHaveTextContent('password123') // Ensure password is not shown
    })
  })

  describe('TodoApp Integration', () => {
    it('handles adding and deleting multiple todos correctly', async () => {
      const user = userEvent.setup()
      render(<TodoApp />)
      
      const input = screen.getByTestId('todo-input')
      const addButton = screen.getByTestId('add-button')
      
      // Add multiple todos
      const todos = ['Buy groceries', 'Walk the dog', 'Finish homework', 'Call mom']
      
      for (const todo of todos) {
        await user.type(input, todo)
        await user.click(addButton)
      }
      
      // Verify all todos are present
      const todoItems = screen.getAllByTestId('todo-item')
      expect(todoItems).toHaveLength(4)
      
      todos.forEach((todo, index) => {
        expect(todoItems[index]).toHaveTextContent(todo)
      })
      
      // Delete every other todo (index 0 and 2)
      const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
      await user.click(deleteButtons[0]) // Delete "Buy groceries"
      
      // Get updated delete buttons after first deletion
      const updatedDeleteButtons = screen.getAllByRole('button', { name: /delete/i })
      await user.click(updatedDeleteButtons[1]) // Delete "Finish homework" (was index 2, now index 1)
      
      // Verify only 2 todos remain
      const remainingTodos = screen.getAllByTestId('todo-item')
      expect(remainingTodos).toHaveLength(2)
      expect(remainingTodos[0]).toHaveTextContent('Walk the dog')
      expect(remainingTodos[1]).toHaveTextContent('Call mom')
    })

    it('can add todos using Enter key and button alternatively', async () => {
      const user = userEvent.setup()
      render(<TodoApp />)
      
      const input = screen.getByTestId('todo-input')
      const addButton = screen.getByTestId('add-button')
      
      // Add first todo using Enter key
      await user.type(input, 'First todo{enter}')
      
      // Add second todo using button
      await user.type(input, 'Second todo')
      await user.click(addButton)
      
      // Add third todo using Enter key
      await user.type(input, 'Third todo{enter}')
      
      const todoItems = screen.getAllByTestId('todo-item')
      expect(todoItems).toHaveLength(3)
      expect(todoItems[0]).toHaveTextContent('First todo')
      expect(todoItems[1]).toHaveTextContent('Second todo')
      expect(todoItems[2]).toHaveTextContent('Third todo')
    })

    it('trims whitespace from todos', async () => {
      const user = userEvent.setup()
      render(<TodoApp />)
      
      const input = screen.getByTestId('todo-input')
      const addButton = screen.getByTestId('add-button')
      
      // Add todo with leading and trailing whitespace
      await user.type(input, '   Todo with spaces   ')
      await user.click(addButton)
      
      const todoItem = screen.getByTestId('todo-item')
      expect(todoItem).toHaveTextContent('Todo with spaces')
      expect(todoItem).not.toHaveTextContent('   Todo with spaces   ')
    })
  })

  describe('Accessibility Tests', () => {
    it('Counter has proper button labels', () => {
      render(<Counter />)
      
      const incrementButton = screen.getByRole('button', { name: /increment/i })
      const decrementButton = screen.getByRole('button', { name: /decrement/i })
      
      expect(incrementButton).toBeInTheDocument()
      expect(decrementButton).toBeInTheDocument()
    })

    it('LoginForm has proper form labels', () => {
      render(<LoginForm />)
      
      const emailLabel = screen.getByLabelText(/email/i)
      const passwordLabel = screen.getByLabelText(/password/i)
      
      expect(emailLabel).toBeInTheDocument()
      expect(passwordLabel).toBeInTheDocument()
    })

    it('TodoApp has proper input accessibility', () => {
      render(<TodoApp />)
      
      const input = screen.getByPlaceholderText(/enter a new todo/i)
      const addButton = screen.getByRole('button', { name: /add/i })
      
      expect(input).toBeInTheDocument()
      expect(addButton).toBeInTheDocument()
    })
  })
})
