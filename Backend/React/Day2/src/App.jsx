import React from 'react'
import Welcome from "./Components/Welcome"
import Navbar from "./Components/Navbar"
import StudentProfile from "./Components/StudentProfile"
import Footer from "./Components/Footer"
const App = () => {
  return (
    <div style={{textAlign:"center",padding:"5px",margin:"5px"}}>
      <Welcome />
      <Navbar />
      <StudentProfile />
      <Footer />



    </div>
  )
}

export default App