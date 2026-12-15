import React from 'react'
import {useNavigate} from 'react-router-dom'
const Contact = () => {
    const navigate=useNavigate()
  return (
   <>
   <h2>Contact Details</h2>
   <p>Gmail : reactllogic@gmail.com</p>
   <p>Mobile Number :9898989898</p>
   <button onClick={()=>navigate(-1)}>Back</button>
   {/* <button onClick={()=>navigate(1)}>Next</button> */}
   
   
   </>
  )
}

export default Contact