import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const addStudent = (e) => {
    e.preventDefault();

    if (!rollNo || !name || !marks) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      rollNo,
      name,
      marks,
    };

    setStudents([...students, newStudent]);

    setRollNo("");
    setName("");
    setMarks("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const getGrade = (marks) => {
    if (marks >= 90) return "A+";
    if (marks >= 75) return "A";
    if (marks >= 60) return "B";
    if (marks >= 40) return "C";
    return "F";
  };

  return (
    <div className="container">
      <h1>🎓 Student Report Card Manager</h1>

      <form onSubmit={addStudent} className="form">
        <input
          type="text"
          placeholder="Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />

        <button type="submit">Add Student</button>
      </form>

      <h3>Total Students: {students.length}</h3>

      <div className="cards">
        {students.length === 0 ? (
          <p>No Students Added Yet</p>
        ) : (
          students.map((student) => (
            <div className="card" key={student.id}>
              <h2>{student.name}</h2>
              <p><b>Roll No:</b> {student.rollNo}</p>
              <p><b>Marks:</b> {student.marks}</p>
              <p><b>Grade:</b> {getGrade(student.marks)}</p>

              <button
                className="delete-btn"
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;