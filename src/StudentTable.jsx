import React from "react";

function StudentList({ students, deleteStudent }) {
  const getGrade = (marks) => {
    if (marks >= 90) return "A+";
    if (marks >= 75) return "A";
    if (marks >= 60) return "B";
    if (marks >= 40) return "C";
    return "F";
  };

  return (
    <div className="card-container">
      {students.map((student) => (
        <div className="card" key={student.id}>
          <h3>{student.name}</h3>

          <p><strong>Roll No:</strong> {student.rollNo}</p>
          <p><strong>Marks:</strong> {student.marks}</p>
          <p><strong>Grade:</strong> {getGrade(student.marks)}</p>

          <button
            className="delete-btn"
            onClick={() => deleteStudent(student.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;