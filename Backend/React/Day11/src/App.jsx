
import { useState } from "react"

const App = () => {

  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userPassword: ""
  })

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div>
      <h2>User Registration</h2>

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
        type="password"
        name="userPassword"
        placeholder="Enter Password"
        value={userData.userPassword}
        onChange={handleChange}
      />

      <h3>User Data:</h3>

      <p>Name: {userData.userName}</p>
      <p>Email: {userData.userEmail}</p>
      <p>Password: {userData.userPassword}</p>

    </div>
  )
}

export default App
