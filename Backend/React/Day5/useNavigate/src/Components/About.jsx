import React from 'react'
import {useNavigate} from 'react-router-dom'
const About = () => {
    const navigate=useNavigate()
  return (
    <>
    <h2>About Page</h2>
    <p>React is JavaScript library used to build Dynamic Applications such as Single Page Applications</p>
    
    <button onClick={()=>navigate(-1)}>Back</button>
    <button onClick={()=>navigate("/Contact")}>Next</button>
    
    </>
  )
}

export default About