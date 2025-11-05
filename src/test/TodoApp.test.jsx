import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import TodoApp from '../components/TodoApp'

describe('TodoApp Component', () => {
  it('renders input and add button', () => {
    render(<TodoApp />)
    
    const heading = screen.getByRole('heading', { name: /todo app/i })
    const input = screen.getByTestId('todo-input')
    const addButton = screen.getByTestId('add-button')
    
    expect(heading).toBeInTheDocument()
    expect(input).toBeInTheDocument()
    expect(addButton).toBeInTheDocument()
  })

  it('shows empty message when no todos', () => {
    render(<TodoApp />)
    
    const emptyMessage = screen.getByTestId('empty-message')
    expect(emptyMessage).toBeInTheDocument()
    expect(emptyMessage).toHaveTextContent('No todos yet. Add one above!')
  })

  it('adds a todo when add button is clicked', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    
    const input = screen.getByTestId('todo-input')
    const addButton = screen.getByTestId('add-button')
    
    // Type in the input
    await user.type(input, 'Learn React Testing')
    
    // Click add button
    await user.click(addButton)
    
    // Check if todo appears in the list
    const todoItem = screen.getByTestId('todo-item')
    expect(todoItem).toBeInTheDocument()
    expect(todoItem).toHaveTextContent('Learn React Testing')
    
    // Check if input is cleared
    expect(input).toHaveValue('')
    
    // Check if empty message is gone
    const emptyMessage = screen.queryByTestId('empty-message')
    expect(emptyMessage).not.toBeInTheDocument()
  })

  it('adds a todo when Enter key is pressed', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    
    const input = screen.getByTestId('todo-input')
    
    // Type in the input and press Enter
    await user.type(input, 'Complete assignment{enter}')
    
    // Check if todo appears in the list
    const todoItem = screen.getByTestId('todo-item')
    expect(todoItem).toBeInTheDocument()
    expect(todoItem).toHaveTextContent('Complete assignment')
  })

  it('does not add empty todos', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    
    const addButton = screen.getByTestId('add-button')
    
    // Click add button without typing anything
    await user.click(addButton)
    
    // Check if empty message is still there
    const emptyMessage = screen.getByTestId('empty-message')
    expect(emptyMessage).toBeInTheDocument()
    
    // Check if no todo items are present
    const todoItems = screen.queryAllByTestId('todo-item')
    expect(todoItems).toHaveLength(0)
  })

  it('does not add todos with only whitespace', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    
    const input = screen.getByTestId('todo-input')
    const addButton = screen.getByTestId('add-button')
    
    // Type only spaces
    await user.type(input, '   ')
    await user.click(addButton)
    
    // Check if empty message is still there
    const emptyMessage = screen.getByTestId('empty-message')
    expect(emptyMessage).toBeInTheDocument()
    
    // Check if no todo items are present
    const todoItems = screen.queryAllByTestId('todo-item')
    expect(todoItems).toHaveLength(0)
  })

  it('adds multiple todos to the list', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    
    const input = screen.getByTestId('todo-input')
    const addButton = screen.getByTestId('add-button')
    
    // Add first todo
    await user.type(input, 'First todo')
    await user.click(addButton)
    
    // Add second todo
    await user.type(input, 'Second todo')
    await user.click(addButton)
    
    // Check if both todos are present
    const todoItems = screen.getAllByTestId('todo-item')
    expect(todoItems).toHaveLength(2)
    expect(todoItems[0]).toHaveTextContent('First todo')
    expect(todoItems[1]).toHaveTextContent('Second todo')
  })

  it('deletes a todo when delete button is clicked', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    
    const input = screen.getByTestId('todo-input')
    const addButton = screen.getByTestId('add-button')
    
    // Add a todo
    await user.type(input, 'Todo to delete')
    await user.click(addButton)
    
    // Verify todo is added
    let todoItem = screen.getByTestId('todo-item')
    expect(todoItem).toBeInTheDocument()
    
    // Find and click delete button
    const deleteButton = screen.getByRole('button', { name: /delete/i })
    await user.click(deleteButton)
    
    // Verify todo is deleted
    todoItem = screen.queryByTestId('todo-item')
    expect(todoItem).not.toBeInTheDocument()
    
    // Verify empty message appears again
    const emptyMessage = screen.getByTestId('empty-message')
    expect(emptyMessage).toBeInTheDocument()
  })

  it('deletes the correct todo when multiple todos exist', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    
    const input = screen.getByTestId('todo-input')
    const addButton = screen.getByTestId('add-button')
    
    // Add multiple todos
    await user.type(input, 'First todo')
    await user.click(addButton)
    
    await user.type(input, 'Second todo')
    await user.click(addButton)
    
    await user.type(input, 'Third todo')
    await user.click(addButton)
    
    // Verify all todos are present
    let todoItems = screen.getAllByTestId('todo-item')
    expect(todoItems).toHaveLength(3)
    
    // Delete the second todo (middle one)
    const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
    await user.click(deleteButtons[1])
    
    // Verify only 2 todos remain and the correct one was deleted
    todoItems = screen.getAllByTestId('todo-item')
    expect(todoItems).toHaveLength(2)
    expect(todoItems[0]).toHaveTextContent('First todo')
    expect(todoItems[1]).toHaveTextContent('Third todo')
  })
})
