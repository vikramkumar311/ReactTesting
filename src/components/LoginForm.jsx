import { useState } from 'react'
import './LoginForm.css'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [welcomeMessage, setWelcomeMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && password) {
      setWelcomeMessage(`Welcome, ${email}`)
    }
  }

  return (
    <div className="login-container">
      <h1>Login Form App</h1>
      
      {welcomeMessage ? (
        <div className="welcome-message" data-testid="welcome-message">
          {welcomeMessage}
        </div>
      ) : (
        <form onSubmit={handleSubmit} data-testid="login-form">
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              data-testid="email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              data-testid="password-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button 
            type="submit" 
            data-testid="login-button"
            className="login-btn"
          >
            Login
          </button>
        </form>
      )}
    </div>
  )
}

export default LoginForm
