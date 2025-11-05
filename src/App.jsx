import { useState } from 'react'
import Counter from './components/Counter'
import LoginForm from './components/LoginForm'
import TodoApp from './components/TodoApp'
import './App.css'

function App() {
  const [activeComponent, setActiveComponent] = useState('counter')

  const renderComponent = () => {
    switch (activeComponent) {
      case 'counter':
        return <Counter />
      case 'login':
        return <LoginForm />
      case 'todo':
        return <TodoApp />
      default:
        return <Counter />
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React Testing Library Demo</h1>
        <nav className="nav-buttons">
          <button 
            onClick={() => setActiveComponent('counter')}
            className={activeComponent === 'counter' ? 'active' : ''}
          >
            Counter App
          </button>
          <button 
            onClick={() => setActiveComponent('login')}
            className={activeComponent === 'login' ? 'active' : ''}
          >
            Login Form
          </button>
          <button 
            onClick={() => setActiveComponent('todo')}
            className={activeComponent === 'todo' ? 'active' : ''}
          >
            Todo App
          </button>
        </nav>
      </header>
      
      <main className="app-main">
        {renderComponent()}
      </main>
    </div>
  )
}

export default App
