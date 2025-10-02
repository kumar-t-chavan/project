import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

const mystyle = {
  margin: "20px"
}


  const negative = ()=>{
    setCount(count - 1)
  }


  const posstive = ()=>{
    setCount(count + 1)
  }


  const clear = ()=>{
    setCount(0)
  }
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Count is {count}</h1>
      <div className="card">
        <button onClick={posstive}>
          Incriment
        </button>

        <button onClick={negative} style={mystyle}>Degrement</button>

        <button onClick={clear}>Clear</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
