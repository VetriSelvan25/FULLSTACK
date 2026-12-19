import React from 'react'
import {useState} from "react"
const App = () => {
  const [count,setCount]=useState(0)

  const handleIncrement=()=>{
    setCount(count+1)
  }
  const handleDecrement=()=>{
    setCount(count-1)
  }

  const handleReset=()=>{
    setCount(0)
  }
  return (
 <>
 
 <h1 className="justify-center m-2 p-2 font-extrabold">Count : {count} </h1>
 <div className="flex p-2 m-2 gap-15">
 <button className="bg-amber-400 w-25 p-2 rounded-4xl shadow-2xl"onClick={handleIncrement}>Increment</button>
 <button  className="bg-blue-400 w-25 p-2 rounded-4xl shadow-2xl" onClick={handleDecrement}>Decrement</button>
 <button  className="bg-red-400 w-25 p-2 rounded-4xl shadow-2xl " onClick={handleReset}>Reset</button> 
 
 </div>
 </>
  )
}

export default App