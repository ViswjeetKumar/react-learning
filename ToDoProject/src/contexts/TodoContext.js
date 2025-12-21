import { createContext, useContext } from "react";

export const TodoContext= createContext({
    todos:[
        {
            id:1,
            todo:"ToDo msg",
            completed:false
        }
    ],
    addToDo:(todo)=>{},
    updateToDo: (id,todo)=>{},
    deleteToDo: (id)=>{},
    toggleComplete:(id)=>{}
})

export const TodoProvider = TodoContext.Provider

function useTodo(){
    return useContext(TodoContext)
}

export default useTodo;