import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>React count is {count}</h1>
      <div className="card">
     <button onClick={()=> setCount(prevCount => prevCount + 1)}>count Increase</button>
      </div>
     <button onClick={()=> setCount(prevCount => prevCount -1)}>count decrese</button>

    </>
  )
}

export default App
