import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', id: null });
  const [searchEmail, setSearchEmail] = useState(''); // Search state

  const fetchStudents = async () => {
    const res = await axios.get('http://localhost:3001/students');
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    if (form.id === null) {
      await axios.post('http://localhost:3001/students', form);
    } else {
      await axios.put(`http://localhost:3001/students/${form.id}`, form);
    }
    setForm({ name: '', email: '', id: null });
    fetchStudents();
  };

  const handleEdit = (student) => setForm(student);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3001/students/${id}`);
    fetchStudents();
  };

  // Email ke mutabiq students filter karein
  const filteredStudents = students.filter((s) =>
    s.email.toLowerCase().includes(searchEmail.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Student CRUD</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search student by email..."
        value={searchEmail}
        onChange={(e) => setSearchEmail(e.target.value)}
        style={{ width: '100%', marginBottom: '15px', boxSizing: 'border-box' }}
      />

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="submit">{form.id === null ? 'Add' : 'Update'}</button>
      </form>

      <ul>
        {filteredStudents.map((s) => (
          <li key={s.id}>
            <span className="student-info">
              <strong>{s.name}</strong> — {s.email}
            </span>
            <div className="actions">
              <button className="edit-btn" onClick={() => handleEdit(s)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(s.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
