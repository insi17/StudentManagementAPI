require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MySQL connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
user: process.env.DB_USER,
password: process.env.DB_PASSWORD,
database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
    } else {
        console.log('MySQL Database Connected Successfully!');
    }
});

// Home route
app.get("/", (req, res) => {
    res.sendFile("C:/Users/Insiya Zehra/OneDrive/Desktop/StudentManagementAPI/public/index.html");
});

// CREATE - Add student
app.post('/students', (req, res) => {
    const { name, email } = req.body;

    db.query(
        'INSERT INTO students (name, email) VALUES (?, ?)',
        [name, email],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: 'Student added successfully', id: result.insertId });
        }
    );
});

// READ - View students
app.get('/students', (req, res) => {
    db.query('SELECT * FROM students', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// UPDATE - Update student
app.put('/students/:id', (req, res) => {
    const { name, email } = req.body;

    db.query(
        'UPDATE students SET name = ?, email = ? WHERE id = ?',
        [name, email, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json({ message: 'Student updated successfully' });
        }
    );
});

// DELETE - Delete student
app.delete('/students/:id', (req, res) => {
    db.query(
        'DELETE FROM students WHERE id = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json({ message: 'Student deleted successfully' });
        }
    );
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});