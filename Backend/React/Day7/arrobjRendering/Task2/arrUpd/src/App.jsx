
import { useState } from "react";

const App = () => {

  const [numbers, setNumbers] = useState([
    10, 20, 30, 40, 50
  ]);

  const [num, setNum] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add Number
  const addNumber = () => {
    if (num === "") return;

    setNumbers([...numbers, Number(num)]);
    setNum("");
  };

  // Increase all by 10
  const increase = () => {
    setNumbers(numbers.map(n => n + 10));
  };

  // Update Number
  const updateNumber = () => {
    setNumbers(numbers.map((n, i) =>
      i === editIndex ? Number(num) : n
    ));

    setNum("");
    setEditIndex(null);
  };

  // Delete Even Numbers
  const deleteEven = () => {
    setNumbers(numbers.filter(n => n % 2 !== 0));
  };

  // Sum
  const sum = numbers.reduce((total, n) =>
    total + n, 0
  );

  // Reset
  const reset = () => {
    setNumbers([10, 20, 30, 40, 50]);
    setNum("");
    setEditIndex(null);
  };

  return (
    <div>
      <h2>Number Management</h2>

      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
        placeholder="Enter number"
      />

      {editIndex === null ? (
        <button onClick={addNumber}>Add</button>
      ) : (
        <button onClick={updateNumber}>Update</button>
      )}

      <button onClick={increase}>Increase +10</button>

      <button onClick={deleteEven}>Delete Even</button>

      <button onClick={reset}>Reset</button>

      <h3>Number List</h3>

      {numbers.map((n, index) => (
        <div key={index}>
          {n}

          <button onClick={() => {
            setNum(String(n));
            setEditIndex(index);
          }}>
            Edit
          </button>
        </div>
      ))}

      <h3>Total Count: {numbers.length}</h3>

      <h3>Sum: {sum}</h3>

    </div>
  );
};

export default App;
