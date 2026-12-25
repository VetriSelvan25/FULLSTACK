
import { useState } from "react";

const App = () => {

  const [fruits, setFruits] = useState([
    "Apple", "Mango", "Banana"
  ]);

  const [name, setName] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add Fruit
  const addFruit = () => {
    if (name === "") return;

    setFruits([...fruits, name]);
    setName("");
  };

  // Update Fruit
  const updateFruit = () => {
    const updated = fruits.map((fruit, index) =>
      index === editIndex ? name : fruit
    );

    setFruits(updated);
    setName("");
    setEditIndex(null);
  };

  // Delete Fruit
  const deleteFruit = (index) => {
    const updated = fruits.filter((fruit, i) =>
      i !== index
    );

    setFruits(updated);
  };

  return (
    <div>
      <h2>Fruit Management</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter fruit"
      />

      {editIndex === null ? (
        <button onClick={addFruit}>Add</button>
      ) : (
        <button onClick={updateFruit}>Update</button>
      )}

      <h3>Total Fruits: {fruits.length}</h3>

      {fruits.map((fruit, index) => (
        <div key={index}>
          {index + 1}. {fruit}

          <button onClick={() => {
            setName(fruit);
            setEditIndex(index);
          }}>
            Edit
          </button>

          <button onClick={() => deleteFruit(index)}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
};

export default App;
