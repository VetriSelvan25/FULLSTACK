import {useState} from "react"

const App=()=>{
  const [arr,setArr]=useState([])
  const [currentValue,setCurrentValue] =useState("")
  const [editIndex,setEditIndex] = useState(null)
  const handleChange=(e)=>{
    setCurrentValue(e.target.value)
  }

  const handleSave=()=>{
    if(!currentValue.trim()) return
    if(editIndex===null){
    setArr((p)=>[...p,currentValue])}
    else{
      setArr(p=>p.map((e,i)=>i==editIndex?currentValue:e))
    }
    setCurrentValue("")
    setEditIndex(null)
  }

  const handleEdit=(e,i)=>{
    setCurrentValue(e)
    setEditIndex(i)
  }

  const handleDelete=(userid)=>{
    setArr(p=>p.filter((e,i)=>i!==userid))
  }
  return (
    <>
    <h2>Fruits Management</h2>
    <label htmlFor="inputs">Enter the fruit name : </label>
    <input type="text" onChange={handleChange} id="inputs" value={currentValue} placeholder="Type the fruits to Add" />
    <button onClick={handleSave} >{editIndex==null?"Add":"Update"}</button>

   
    <ul>
    {arr.map((e,i)=>(
      <li key={i}>
        {e}
        <br />
        
        <button onClick={()=>handleEdit(e,i)}>Edit</button>
        <button onClick ={()=>handleDelete(i)}>Delete</button>
       
      </li>
))}
    </ul>
    </>
  )
}
export default App