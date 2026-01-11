const API_URL = "http://localhost:5000/api/students";

export const getStudents = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getStudentById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};
