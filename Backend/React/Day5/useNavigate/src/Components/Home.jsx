import React from 'react'
import {useNavigate} from 'react-router-dom'
const Home = () => {
    const navigate = useNavigate()
  return (
    <>
    <h2>Home Page</h2>
    <p>Everything you need is available in React</p>
    <button onClick={()=>navigate(-1)}>Back</button>
    <button onClick={()=>navigate("/About")}>Next</button>
    
    
    </>
  )
}

export default Home