import { useState } from 'react'
import './Counter.css'

function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)

  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      <div className="counter-display">
        <span data-testid="count-value">{count}</span>
      </div>
      <div className="counter-buttons">
        <button 
          onClick={increment}
          data-testid="increment-button"
          className="increment-btn"
        >
          Increment
        </button>
        <button 
          onClick={decrement}
          data-testid="decrement-button"
          className="decrement-btn"
        >
          Decrement
        </button>
      </div>
    </div>
  )
}

export default Counter
