
import { useState } from "react";

const App = () => {

  const [user, setUser] = useState({
    name: "Bala",
    age: 22,
    city: "Chennai"
  });

  // Add Email
  const addEmail = () => {
    setUser({
      ...user,
      email: "bala@gmail.com"
    });
  };

  // Update Name
  const updateName = () => {
    setUser({
      ...user,
      name: "Vetri"
    });
  };

  // Update Age
  const updateAge = () => {
    setUser({
      ...user,
      age: 23
    });
  };

  // Delete City
  const deleteCity = () => {
    const { city, ...rest } = user;
    setUser(rest);
  };

  // Update Multiple Properties
  const updateMultiple = () => {
    setUser({
      ...user,
      name: "Kumar",
      age: 25,
      city: "Coimbatore"
    });
  };

  return (
    <div>
      <h2>User Profile Management</h2>

      <button onClick={addEmail}>Add Email</button>

      <button onClick={updateName}>Update Name</button>

      <button onClick={updateAge}>Update Age</button>

      <button onClick={deleteCity}>Delete City</button>

      <button onClick={updateMultiple}>Update Multiple</button>

      <h3>User Details</h3>

      <pre>{JSON.stringify(user, null, 2)}</pre>

    </div>
  );
};

export default App;
