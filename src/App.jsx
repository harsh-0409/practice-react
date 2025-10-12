import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import './style.css'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <h1>Welcome to my project</h1>
      <p>Practice React project for git pages without git actions</p>
    </div>
  )
}

export default App
