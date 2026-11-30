const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const bodyParser = require('body-parser');
const app = express();

app.use(cors());
app.use(bodyParser.json());

// Database connection setup
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'apna_naya_password',
  database: 'advanced_crud_lab'
});

db.connect();

// Read all students
app.get('/students', (req, res) => {
  db.query('SELECT * FROM students', (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result); // return student list
  });
});

// Create a new student
app.post('/students', (req, res) => {
  const { name, email } = req.body;
  db.query('INSERT INTO students (name, email) VALUES (?, ?)', [name, email], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Student added' });
  });
});

// Update existing student
app.put('/students/:id', (req, res) => {
  const { name, email } = req.body;
  const { id } = req.params;
  db.query('UPDATE students SET name = ?, email = ? WHERE id = ?', [name, email, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Student updated' });
  });
});

// Delete a student by ID
app.delete('/students/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM students WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Student deleted' });
  });
});

// Start server
app.listen(3001, () => console.log('Server running on port 3001'));
