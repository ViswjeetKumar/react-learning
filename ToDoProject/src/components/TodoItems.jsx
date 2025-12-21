import React, { useState } from 'react'
import useTodo from '../contexts/TodoContext';

function TodoItem({ todo }) {
    const [isToDoEditable , setIsTodoEditable] = useState(false)
    const [toDoMsg, setTodoMsg ] = useState(todo.todo)
    const {updateToDo, deleteToDo, toggleComplete }= useTodo()

    const editToDo=()=>{
        updateToDo(todo.id, {...todo, todo:toDoMsg})
        setIsTodoEditable(false)
    }

    const toggleCompleted=()=>{
        toggleComplete(todo.id)
    }



  return (
      <div
          className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
              todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
          }`}
      >
          <input
              type="checkbox"
              className="cursor-pointer"
              checked={todo.completed}
              onChange={toggleCompleted}
          />
          <input
              type="text"
              className={`border outline-none w-full bg-transparent rounded-lg ${
                  isToDoEditable ? "border-black/10 px-2" : "border-transparent"
              } ${todo.completed ? "line-through" : ""}`}
              value={toDoMsg}
              onChange={(e) => setTodoMsg(e.target.value)}
              readOnly={!isToDoEditable}
          />
          {/* Edit, Save Button */}
          <button
              className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
              onClick={() => {
                  if (todo.completed) return;

                  if (isToDoEditable) {
                      editToDo();
                  } else setIsTodoEditable((prev) => !prev);
              }}
              disabled={todo.completed}
          >
              {isToDoEditable ? "📁" : "✏️"}
          </button>
          {/* Delete Todo Button */}
          <button
              className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
              onClick={() => deleteToDo(todo.id)}
          >
              ❌
          </button>
      </div>
  );
}

export default TodoItem;