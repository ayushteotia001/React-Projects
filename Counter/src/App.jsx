import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const addValue = () => {
    if (count < 20){
      setCount(count + 1)
    }
  }

  const removeValue = () => {
    if (count > 0){
      setCount(count - 1)
    }
  }

  return (
    <>
      <div className="App">
        <h1>Counter App</h1>
        <p>Current Count: {count}</p>
        <button onClick={addValue}>Increment</button>
        <button onClick={removeValue}>Decrement</button>
        </div>
    </>
  )
}

export default App
