
import {useState} from "react"

const App=()=>{

  const [users,setUsers]=useState([
    {id:1,name:"Vetri",age:23},
    {id:2,name:"Arun",age:22},
    {id:3,name:"Kumar",age:24}
  ])

  const [editId,setEditId]=useState(null)

  const [editedUser,setEditedUser]=useState({
    name:"",
    age:""
  })

  // Input Change
  const handleChange=(e)=>{
    const {name,value}=e.target

    setEditedUser((p)=>({
      ...p,
      [name]:value
    }))
  }

  // Add and Update
  const handleSave=()=>{
    if(!editedUser.name.trim() || !editedUser.age){
      alert("Please enter all details")
      return
    }

    if(editId===null){
      setUsers((p)=>[
        ...p,
        {
          id:Date.now(),
          ...editedUser
        }
      ])
    }
    else{
      setUsers((p)=>p.map((user,index)=>
        index===editId
        ? {...user,...editedUser}
        : user
      ))
    }

    setEditId(null)

    setEditedUser({
      name:"",
      age:""
    })
  }

  // Edit
  const handleEdit=(index)=>{
    setEditId(index)
    setEditedUser({...users[index]})
  }

  // Cancel
  const handleCancel=()=>{
    setEditId(null)

    setEditedUser({
      name:"",
      age:""
    })
  }

  // Delete
  const handleDelete=(index)=>{
    setUsers((p)=>p.filter((user,i)=>i!==index))

    if(editId===index){
      handleCancel()
    }
    else if(editId!==null && editId>index){
      setEditId((p)=>p-1)
    }
  }

  return(
    <>
      <h2>User Management</h2>

      <label>Name : </label>
      <input
        type="text"
        name="name"
        value={editedUser.name}
        onChange={handleChange}
        placeholder="Enter name"
      />

      <br/><br/>

      <label>Age : </label>
      <input
        type="number"
        name="age"
        value={editedUser.age}
        onChange={handleChange}
        placeholder="Enter age"
      />

      <br/><br/>

      <button onClick={handleSave}>
        {editId===null?"Add User":"Save"}
      </button>

      {editId!==null && (
        <button onClick={handleCancel}>
          Cancel
        </button>
      )}

      <hr/>

      <h3>User List</h3>

      <ul>
        {users.map((user,index)=>(
          <li key={user.id}>
            <p>Name : {user.name}</p>
            <p>Age : {user.age}</p>

            <button onClick={()=>handleEdit(index)}>
              Edit
            </button>

            <button onClick={()=>handleDelete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

    </>
  )
}

export default App
