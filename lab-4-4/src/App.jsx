import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [list, setList] = useState(["Task 1"])

  const handleAdd = () => {
    setList([...list, "New Task"])
    list.map((task) => <li>{task}</li>)
  }

  return (
    <>
    <input type="text" placeholder='Enter your task' value="task"></input>
    <button onClick={handleAdd}>Add</button>
    </>
  )
}

export default App
