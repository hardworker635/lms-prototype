const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 5501;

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

// Define a route to handle login
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Check if email and password match in the database
  db.query(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, password],
    (error, results) => {
      if (error) {
        console.error('Database error:', error);
        return res.status(500).json({ error: 'Database error' });
      }

      if (results.length === 0) {
        // No matching user found
        return res.status(401).json({ error: 'Invalid credentials' });
        alert("invalid password");
      }

      // User found, send a success response
      res.status(200).json({ message: 'Login successful' });
      console.log("login successful");
    }
  );
});

// Start the server
app.listen(port, () => {`listening on port ${port}`
});
