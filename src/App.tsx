import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Welcome to Hospital management system</h1>
      <div className='hometab'><span><a href="/login">Login</a></span><span><a href='/registration'>Registration</a></span></div>
    </>
  )
}

export default App
