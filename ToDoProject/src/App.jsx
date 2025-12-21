
import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './contexts'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItems'

function App() {
  const [todos, setTodos] = useState([])

  const addToDo=(todo)=>{
    setTodos((prevToDo)=>[{id:Date.now(), ...todo}, ...prevToDo])
  }

  const updateToDo=(id, todo)=>{
    setTodos((prev)=> prev.map((prevDoto)=>(prevDoto.id === id? todo: prevDoto)))
  }

  

  const deleteToDo=(id)=>{
    setTodos((prev)=>prev.filter((prevToDo)=> prevToDo.id !==id))
  }

  const toggleComplete=(id)=>{
    setTodos((prev)=>prev.map((prevToDo)=>prevToDo.id ===id ?{...prevToDo, completed:!prevToDo.completed}:prevToDo))
  }

  useEffect(()=>{
    const todos= JSON.parse(window.localStorage.getItem("todos"))
    if(todos && todos.length>0){
      setTodos(todos)
    }
  },[])

  useEffect(()=>{
    window.localStorage.setItem("todos", JSON.stringify(todos))
  },[todos])
  return (
  <TodoProvider value={{todos, addToDo, updateToDo, deleteToDo, toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm/>
                        
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        { todos.map((todo)=>(
                          <div className='w-full'
                          key={todo.id}
                          >
                            <TodoItem todo={todo}/>

                          </div>
                        )) }
                    </div>
                </div>
            </div>
    </TodoProvider>
    
  )
}

export default App
