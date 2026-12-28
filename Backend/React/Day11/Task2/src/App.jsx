
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const App = () => {

  const navigate = useNavigate()

  const data = [
    {
      userEmail: "vetri@gmail.com",
      userPassword: "12345"
    },
    {
      userEmail: "test@gmail.com",
      userPassword: "123"
    }
  ]

  const [userData, setUserData] = useState({
    userEmail: "",
    userPassword: ""
  })

  const [error, setError] = useState("")

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const found = data.find((item) =>
      item.userEmail === userData.userEmail &&
      item.userPassword === userData.userPassword
    )

    if (found) {
      navigate("/dashboard")
    }
    else {
      setError("Invalid Email or Password")
    }
  }

  return (
    <div>
      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>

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

        <br /><br />

        <button type="submit">Login</button>

      </form>

      <p>{error}</p>

    </div>
  )
}

export default App
