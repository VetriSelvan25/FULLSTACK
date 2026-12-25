
import { useState } from "react";

const App = () => {

  const [students, setStudents] = useState([
    { id: 1, name: "Bala", marks: 80 },
    { id: 2, name: "Arun", marks: 65 },
    { id: 3, name: "Priya", marks: 90 }
  ]);

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [editId, setEditId] = useState(null);

  // Add Student
  const addStudent = () => {
    if (name === "" || marks === "") return;

    const newStudent = {
      id: Date.now(),
      name: name,
      marks: Number(marks)
    };

    setStudents([...students, newStudent]);

    setName("");
    setMarks("");
  };

  // Update Student
  const updateStudent = () => {
    const updated = students.map((student) =>
      student.id === editId
        ? { ...student, name: name, marks: Number(marks) }
        : student
    );

    setStudents(updated);
    setName("");
    setMarks("");
    setEditId(null);
  };

  // Delete Student
  const deleteStudent = (id) => {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  };

  // Increase Marks by 5
  const increaseMarks = () => {
    setStudents(
      students.map((student) => ({
        ...student,
        marks: Math.min(student.marks + 5, 100)
      }))
    );
  };

  // Students above 75
  const above75 = students.filter(
    (student) => student.marks > 75
  );

  return (
    <div>

      <h2>Student Management System</h2>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      {editId === null ? (
        <button onClick={addStudent}>Add Student</button>
      ) : (
        <button onClick={updateStudent}>Update Student</button>
      )}

      <h3>Total Students: {students.length}</h3>

      <button onClick={increaseMarks}>
        Increase All Marks +5
      </button>

      <h3>Student Details</h3>

      {students.map((student) => (
        <div key={student.id}>

          {student.id} - {student.name} - {student.marks}

          <button onClick={() => {
            setName(student.name);
            setMarks(String(student.marks));
            setEditId(student.id);
          }}>
            Edit
          </button>

          <button onClick={() => deleteStudent(student.id)}>
            Delete
          </button>

        </div>
      ))}

      <h3>Students Scored Above 75</h3>

      {above75.map((student) => (
        <p key={student.id}>
          {student.name} - {student.marks}
        </p>
      ))}

    </div>
  );
};

export default App;
