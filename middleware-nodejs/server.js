// const express = require('express');
// const mysql = require('mysql2');
// const cors = require('cors');


// const app = express();
// const port = 5001; // Choose the port you want to run the server on

// let count = 0; 
// // Function to generate a unique user_id
// function generateUniqueId() {
//     count++; // Increment the count
//     return count.toString();
// }
// // Middleware
// app.use(cors());
// app.use(express.json());

// // MySQL Database Connection
// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root', // Replace with your MySQL username
//   password: 'Interstellar123$', // Replace with your MySQL password
//   database: 'library_ms', // Replace with your MySQL database name
// });

// // Check MySQL Connection
// db.connect((err) => {
//   if (err) {
//     console.error('MySQL connection error:', err);
//   } else {
//     console.log('Connected to MySQL');
//   }
// });

// // Handle POST Request
// app.post('/register', (req, res) => {

//     const { name, gender, password, email, contactNo } = req.body;
//     console.log(req.body);
//     // Check if the email already exists in the database
//     const checkEmailQuery = 'SELECT * FROM users WHERE email = ?';
//      db.query(checkEmailQuery, [email], (checkEmailErr, results) => {
//        if (checkEmailErr) {
//          console.error('Error checking email:', checkEmailErr);
//          res.status(500).json({ message: 'Internal server error' });
//        } else {
//          if (results.length > 0) {
//            // Email already exists
//            res.status(400).json({ message: 'Email already exists' });
//          } else {
//     //       // Generate a unique user_id (you can use a UUID library for this)
//            const user_id = generateUniqueId(); // Implement this function or use a library like 'uuid'
  
//     //       // Insert the new user into the 'users' table
//            const insertUserQuery = 'INSERT INTO users (user_id, name, gender, password, email, contact_no) VALUES (?, ?, ?, ?, ?, ?)';
//            db.query(
//              insertUserQuery,
//              [user_id, name, gender, password, email, contactNo],
//             (insertErr, insertResult) => {
//               if (insertErr) {
//                 console.error('Error adding user:', insertErr);
//                 res.status(500).json({ message: 'Internal server error' });
//               } else {
//                 res.json({ message: 'User added successfully' });
//               }
//             }
//           );
//         }
//       }
//     });
//   });
  





// // Start the server
// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 5001;

let count = 0;

// Function to generate a unique user_id
function generateUniqueId() {
  count++; // Increment the count
  return count.toString();
}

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

// Handle POST Request
app.post('/register', (req, res) => {
  const { name, gender, password, email, contactNo } = req.body;
  console.log(req.body);

  // Check if the email already exists in the database
  const checkEmailQuery = 'SELECT * FROM users WHERE email = ?';
  db.query(checkEmailQuery, [email], (checkEmailErr, results) => {
    if (checkEmailErr) {
      console.error('Error checking email:', checkEmailErr);
      res.status(500).json({ message: 'Internal server error' });
    } else {
      if (results.length > 0) {
        // Email already exists
        res.status(400).json({ message: 'Email already exists' });
      } else {
        // Generate a unique user_id (you can use a UUID library for this)
        const user_id = generateUniqueId(); // Implement this function or use a library like 'uuid'

        // Insert the new user into the 'users' table
        const insertUserQuery =
          'INSERT INTO users (user_id, name, gender, password, email, contact_no) VALUES (?, ?, ?, ?, ?, ?)';
        db.query(
          insertUserQuery,
          [user_id, name, gender, password, email, contactNo],
          (insertErr, insertResult) => {
            if (insertErr) {
              console.error('Error adding user:', insertErr);
              res.status(500).json({ message: 'Internal server error' });
            } else {
              res.json({ successMessage: 'User added successfully to the database' });
            }
          }
        );
      }
    }
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
