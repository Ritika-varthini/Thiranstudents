import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentsList from "./pages/StudentsList";
import StudentProfile from "./pages/StudentProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentsList />} />
        <Route path="/students/:id" element={<StudentProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
