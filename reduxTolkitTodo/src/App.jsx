import { useState } from 'react'
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {

  const [editingTodo, setEditingTodo] = useState(null);

  return (
    <div className='px-50 py-20 flex flex-col justify-center '>
      <h1 >Learn About redux Tolkit</h1>
      <AddTodo 
      editingTodo={editingTodo}
      setEditingTodo={setEditingTodo}
      />
      <Todos 
      setEditingTodo={setEditingTodo}
      />
    </div>
  )
}

export default App
