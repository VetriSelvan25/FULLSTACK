
import { useState } from "react"

const App = () => {

  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userAge: ""
  })

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div>
      <h2>User Details</h2>

      <input
        type="text"
        name="userName"
        placeholder="Enter Name"
        value={userData.userName}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="userEmail"
        placeholder="Enter Email"
        value={userData.userEmail}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="userAge"
        placeholder="Enter Age"
        value={userData.userAge}
        onChange={handleChange}
      />

      <h3>User Details:</h3>
      <p>Name: {userData.userName}</p>
      <p>Email: {userData.userEmail}</p>
      <p>Age: {userData.userAge}</p>

    </div>
  )
}

export default App
