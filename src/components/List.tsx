import React, { useContext } from 'react'
import { TodoContext } from '../context/TodoContext'
import { FaTrashAlt } from "react-icons/fa";
import { BiTask, BiTaskX } from "react-icons/bi";




export default function List() {

    const ctx = useContext(TodoContext)
    if (!ctx) return null

    const { TodoLists, removeTodo, statusChanger } = ctx

    return (
        <div className=' w-full flex flex-col justify-center items-center gap-2'>
            {TodoLists.map((todo) => {
                return (
                    <div
                        className='flex items-center justify-between bg-blue-500 w-[70%] p-2 rounded-md text-white font-semibold'
                        key={todo.id}>
                        <div className='flex flex-row-reverse gap-2 items-center'>
                            <h1 className={`${todo.status&&'line-through'}`}>{todo.title}</h1>
                            <button
                                onClick={() => { statusChanger(todo.id) }}>
                                {todo.status ? <BiTask /> : <BiTaskX />}
                            </button>
                        </div>
                        <button
                            onClick={() => removeTodo(todo.id)}
                            className=' hover:text-slate-400 duration-200'>
                            <FaTrashAlt />
                        </button>
                    </div>
                )
            })}
        </div>
    )
}
