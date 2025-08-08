
// const express = require('express');
// const mysql = require('mysql2');
// const cors = require('cors');

// const app = express();
// const port = 5551;

// app.use(cors());
// app.use(express.json());
// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root', // Replace with your MySQL username
//     password: 'Interstellar123$', // Replace with your MySQL password
//     database: 'library_ms', // Replace with your MySQL database name
//   });

//   db.connect((err) => {
//     if (err) {
//       console.error('MySQL connection error:', err);
//     } else {
//       console.log('Connected to MySQL');
//     }
//   });

//   // Endpoint to handle the POST request from the frontend
// // app.post('/add-book', (req, res) => {
// //     const { BookTitle, BookAuthor, YearOfPublication, Publisher, ImageURLS } = req.body;
  
// //     const insertQuery = 'INSERT INTO books (Book-Title, Book-Author, Year-Of-Publication, Publisher, Image-URL-S) VALUES (?, ?, ?, ?, ?)';
  
// //     db.query(insertQuery, [BookTitle, BookAuthor, YearOfPublication, Publisher, ImageURLS], (err, result) => {
// //       if (err) {
// //         console.error('Error inserting book:', err);
// //         res.status(500).json({ error: 'An error occurred while adding the book.' });
// //       } else {
// //         console.log('Book added successfully');
// //         res.status(200).json({ message: 'Book added successfully' });
// //       }
// //     });
// //   });
// // Endpoint to handle the POST request from the frontend
// app.post('/add-book', (req, res) => {
//     const formData = {
//         formAttributes: {}, // You can include form attributes here if needed
//         bookData: bookData,
//       };
      
    
  
//     // Destructure values from the bookData object
//     const { 'Book-Title': BookTitle, 'Book-Author': BookAuthor, 'Year-Of-Publication': YearOfPublication, Publisher, 'Image-URL-S': ImageURLS } = bookData;
  
//     const insertQuery = 'INSERT INTO books (`Book-Title`, `Book-Author`, `Year-Of-Publication`, Publisher, `Image-URL-S`) VALUES (?, ?, ?, ?, ?)';
  
//     db.query(insertQuery, [BookTitle, BookAuthor, YearOfPublication, Publisher, ImageURLS], (err, result) => {
//       if (err) {
//         console.error('Error inserting book:', err);
//         res.status(500).json({ error: 'An error occurred while adding the book.' });
//       } else {
//         console.log('Book added successfully');
//         res.status(200).json({ message: 'Book added successfully' });
//       }
//     });
//   });
  

//   app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
//   });
// const express = require('express');
// const mysql = require('mysql2');
// const cors = require('cors');

// const app = express();
// const port = 5551;

// app.use(cors());
// app.use(express.json());

// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root', // Replace with your MySQL username
//     password: 'Interstellar123$', // Replace with your MySQL password
//     database: 'library_ms',
// });

// db.connect((err) => {
//   if (err) {
//     console.error('MySQL connection error:', err);
//   } else {
//     console.log('Connected to MySQL');
//   }
// });

// app.post('/add-book', (req, res) => {
//   const { 'Book-Title': BookTitle, 'Book-Author': BookAuthor, 'Year-Of-Publication': YearOfPublication, Publisher, 'Image-URL-S': ImageURLS } = req.body;

//   const insertQuery = 'INSERT INTO books (`Book-Title`, `Book-Author`, `Year-Of-Publication`, Publisher, `Image-URL-S`) VALUES (?, ?, ?, ?, ?)';

//   db.query(insertQuery, [BookTitle, BookAuthor, YearOfPublication, Publisher, ImageURLS], (err, result) => {
//     if (err) {
//       console.error('Error inserting book:', err);
//       res.status(500).json({ error: 'An error occurred while adding the book.' });
//     } else {
//       console.log('Book added successfully');
//       res.status(200).json({ message: 'Book added successfully' });
//     }
//   });
// });

// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 6001;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Replace with your MySQL username
    password: 'Interstellar123$', // Replace with your MySQL password
    database: 'library_ms',
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
  } else {
    console.log('Connected to MySQL');
  }
});

app.post('/add-book', (req, res) => {
  const { 'Book-Title': BookTitle, 'Book-Author': BookAuthor, 'Year-Of-Publication': YearOfPublication, Publisher, 'Image-URL-S': ImageURLS } = req.body;

  const insertQuery = 'INSERT INTO books (`Book-Title`, `Book-Author`, `Year-Of-Publication`, Publisher, `Image-URL-S`) VALUES (?, ?, ?, ?, ?)';

  db.query(insertQuery, [BookTitle, BookAuthor, YearOfPublication, Publisher, ImageURLS], (err, result) => {
    if (err) {
      console.error('Error inserting book:', err);
      res.status(500).json({ error: 'An error occurred while adding the book.' });
    } else {
      console.log('Book added successfully');
      res.status(200).json({ message: 'Book added successfully' }); // Send a success message to the frontend
    }
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
