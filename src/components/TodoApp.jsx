import { useState } from 'react'
import './TodoApp.css'

function TodoApp() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(), // Simple ID generation
        text: inputValue.trim()
      }
      setTodos([...todos, newTodo])
      setInputValue('')
    }
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="todo-container">
      <h1>Todo App</h1>
      
      <div className="todo-input-section">
        <input
          type="text"
          data-testid="todo-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a new todo"
          className="todo-input"
        />
        <button 
          onClick={addTodo}
          data-testid="add-button"
          className="add-btn"
        >
          Add
        </button>
      </div>

      <ul className="todo-list" data-testid="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item" data-testid="todo-item">
            <span className="todo-text">{todo.text}</span>
            <button 
              onClick={() => deleteTodo(todo.id)}
              data-testid={`delete-button-${todo.id}`}
              className="delete-btn"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="empty-message" data-testid="empty-message">
          No todos yet. Add one above!
        </p>
      )}
    </div>
  )
}

export default TodoApp
