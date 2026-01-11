import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getStudentById } from "../api/studentApi";

const StudentProfile = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    getStudentById(id).then(setStudent);
  }, [id]);

  if (!student) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">⬅ Back</Link>

      <h2>{student.name}</h2>
      <h4>{student.title}</h4>
      <p>{student.story}</p>

      <h3>Projects</h3>
      {student.projects.map((p, i) => (
        <div key={i}>
          <b>{p.name}</b>
          <p>{p.description}</p>
          <p><i>{p.techStack}</i></p>
        </div>
      ))}

      <h3>Strengths / Remarks</h3>
      {student.strengths.map((s, i) => (
        <div key={i}>
          <b>{s.skill}</b>
          <p>"{s.quote}"</p>
          <small>- {s.author}</small>
        </div>
      ))}

      <h3>Feedback</h3>
      <p>{student.feedback}</p>
    </div>
  );
};

export default StudentProfile;
