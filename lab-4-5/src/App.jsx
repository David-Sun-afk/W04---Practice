import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
const TaskItem =({ name, onRemove }) => (
  <li>{name} <button onClick={onRemove}>Delete</button></li>
)
function App() {
  const [tasks, setTasks] = useState(["React", "JSX", "Props"]);

  const removeTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };
  return (
    <>
    <ul>
      {tasks.map((t, i) => <TaskItem key={i} name={t} onRemove={()=> removeTask(i)} />)}
    </ul>
    </>
  )
}

export default App
