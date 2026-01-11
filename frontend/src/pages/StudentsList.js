import React, { useEffect, useState } from "react";
import { getStudents } from "../api/studentApi";
import { Link } from "react-router-dom";

const StudentsList = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getStudents().then(setStudents);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Students</h2>

      {students.map((student) => (
        <div
          key={student.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "6px",
          }}
        >
          <h3>{student.name}</h3>
          <p><b>{student.title}</b></p>
          <p>{student.shortBio}</p>

          <Link to={`/students/${student.id}`}>
            <button>View Full Profile</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default StudentsList;
