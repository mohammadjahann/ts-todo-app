import React, { useContext } from 'react'
import { TodoContext } from '../context/TodoContext'
import { IoAddOutline } from "react-icons/io5";


export default function Input() {

    const ctx = useContext(TodoContext)
    if (!ctx) { return null }

    const { addTodo, inputValue, setInputValue } = ctx



    return (
        <div className=' w-full flex items-center justify-center gap-2'>

            <input
                value={inputValue}
                onKeyDown={(event:React.KeyboardEvent<HTMLInputElement>)=>{if(event.keyCode===13)addTodo(inputValue)}}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => { setInputValue(event.target.value) }}
                className=' w-[70%] h-[5vh] bg-slate-200 rounded-md'
                type="text" />
            <button
                className=' flex justify-center items-center gap-2 bg-slate-200 py-2 px-3 rounded-md hover:bg-slate-400 duration-200'
                onClick={() => { addTodo(inputValue) }}><IoAddOutline />add</button>
        </div>
    )
}
