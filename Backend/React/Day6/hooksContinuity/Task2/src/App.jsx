import React from 'react'
import {useState} from "react"
const App = () => {
  const [show,setShow]=useState(false)
  const handleClick=()=>{
    setShow(!show)
  }
  return (
    <>
  <form className="bg-pink-200 p-2 m-2">
    <label htmlFor="password">Enter your Password : </label>
    < input className="bg-white rounded-4xl text-black m-1 p-1"id="password"type={show?"text":"password"} placeholder="type here"/>
    <button  type="button" className="bg-green-400 rounded-2xl m-2 p-2" onClick={handleClick}>{show?"Hide":"Show"}</button>
  </form>

    <h2 className="bg-yellow-200 m-2 p-2">Boolean State: {String(show)}</h2>

    </>
  )
}

export default App