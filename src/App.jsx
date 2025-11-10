import React, { useEffect, useState } from "react";
import axios from "axios";
import FirstPage from "./FirstPage";
import "./App.css";

function App() {
  const [page, setPage] = useState("first"); // 'first', 'home'
  const [username, setUsername] = useState("");

  // Student management states
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", course: "" });
  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:8081/students";

  // Fetch students only when on 'home' page
  useEffect(() => {
    if (page === "home") {
      fetchStudents();
    }
  }, [page]);

  const fetchStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API, form);
    }
    setForm({ name: "", email: "", course: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({ name: student.name, email: student.email, course: student.course });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await axios.delete(`${API}/${id}`);
      fetchStudents();
    }
  };

  return (
    <div className="container">
      {page === "first" && (
        <FirstPage setPage={setPage} setUsername={setUsername} />
      )}

      {page === "home" && (
        <div>
          <h1 className="title">🎓 Student Management System</h1>
          <p>Welcome, {username}!</p>
          <button onClick={() => setPage("first")}>Logout</button>

          <form className="form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="course"
              placeholder="Course"
              value={form.course}
              onChange={handleChange}
              required
            />
            <button type="submit">{editingId ? "Update" : "Add"} Student</button>
          </form>

          <table className="students-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.course}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(s)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;

