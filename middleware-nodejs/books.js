const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 5551; // Choose the port you want to run the server on

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Replace with your MySQL username
    password: 'Interstellar123$', // Replace with your MySQL password
    database: 'library_ms', // Replace with your MySQL database name
  });

// Check MySQL Connection
db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
  } else {
    console.log('Connected to MySQL');
  }
});

// Define an API route to fetch books data
app.get('/books', (req, res) => {
  const query = 'SELECT * FROM books';

  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching books data:', err);
      res.status(500).json({ error: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
