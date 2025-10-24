import React, { createContext, useState } from "react";

type Todo = {
  id: number;
  title: string;
  status: boolean;
};

type ContextTypes = {
  TodoLists: Todo[];
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>
  addTodo: (value: string) => void;
  removeTodo: (id: number) => void;
  statusChanger:(id:number)=>void
};

const TodoContext = createContext<ContextTypes | undefined>(undefined)

export default function TodoContextProvider({ children }: { children: React.ReactNode }) {

  const [TodoLists, setTodoList] = useState<Todo[]>([
    { id: 1, title: 'shoping', status: false }
  ])
  const [inputValue, setInputValue] = useState<string>('')

  const addTodo = (value: string): void => {
    const newTodo: Todo = { id: Date.now(), title: value, status: false }
    setTodoList([...TodoLists, newTodo])
    setInputValue('')
  }

  const removeTodo = (id: number): void => {
    setTodoList(prev => {
      return prev.filter(todo => todo.id !== id)
    })
  }

  const statusChanger = (id: number): void => {
    setTodoList(prev=>{
      return prev.map(todo=> todo.id === id ? {...todo, status : !todo.status} : todo)
    })
  }



  return (
    <TodoContext.Provider value={{ TodoLists, addTodo, inputValue, setInputValue, removeTodo,statusChanger }}>
      {children}
    </TodoContext.Provider>
  )

}

export { TodoContext }
