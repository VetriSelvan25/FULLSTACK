import React from 'react'

const Card = (props) => {
  return (
    <>
    <div className='rounded-lg border bg-blue-400 p-4 m-2 shadow-md font-bold '>
    <h2 className='text-red-500 font-extrabold text-2xl'>Title : {props.title}</h2>
    {props.children}
    
    
    </div>
    </>
  )
}

export default Card