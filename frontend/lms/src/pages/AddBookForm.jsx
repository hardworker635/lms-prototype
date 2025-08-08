
// import React, { useState } from 'react';
// import './AddBookForm.css'; // Import the CSS file
// import axios from 'axios';


// function AddBookForm() {
//   const initialBookData = {
//     'Book-Title': '',
//     'Book-Author': '',
//     'Year-Of-Publication': '',
//     'Publisher': '',
//     'Image-URL-S': '',
//   };

//   const [bookData, setBookData] = useState(initialBookData);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setBookData({ ...bookData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Send the bookData to the backend using a POST request
//     // axios.post('http://localhost:5551/add-book', initialBookData)
//     //   .then((response) => {
//     //     // Handle a successful response from the server, if needed
//     //     console.log('Book added successfully:', response.data);
//     //     // Clear the form fields after successful submission
//     //     setBookData(initialBookData);
//     //   })
//     //   .catch((error) => {
//     //     // Handle any errors that occur during the POST request
//     //     console.error('Error adding book:', error);
//     //     // You may want to display an error message to the user
//     //   });
//     axios.post('http://localhost:5551/add-book', bookData)
//   .then((response) => {
//     // Handle a successful response from the server, if needed
//     console.log('Book added successfully:', response.data);
//     // Clear the form fields after successful submission
//     setBookData(initialBookData);
//   })
//   .catch((error) => {
//     // Handle any errors that occur during the POST request
//     console.error('Error adding book:', error);
//     // You may want to display an error message to the user
//   });

//   };
  

//   return (
//     <div className="form-container">
//       <h2 className="form-title">Add New Book</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="form-input">
//           <label className="form-label">Book Title:</label>
//           <input
//             type="text"
//             name="Book-Title"
//             value={bookData['Book-Title']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Book Author:</label>
//           <input
//             type="text"
//             name="Book-Author"
//             value={bookData['Book-Author']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Year of Publication:</label>
//           <input
//             type="text"
//             name="Year-Of-Publication"
//             value={bookData['Year-Of-Publication']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Publisher:</label>
//           <input
//             type="text"
//             name="Publisher"
//             value={bookData['Publisher']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Image URL (optional):</label>
//           <input
//             type="text"
//             name="Image-URL-S"
//             value={bookData['Image-URL-S']}
//             onChange={handleChange}
//           />
//         </div>
//         <button type="submit" className="form-button">Add Book</button>
//       </form>
//     </div>
//   );
// }

// export default AddBookForm;
// import React, { useState } from 'react';
// import axios from 'axios';
// import './AddBookForm.css'; // Import the CSS file

// function AddBookForm() {
//   const initialBookData = {
//     'Book-Title': '',
//     'Book-Author': '',
//     'Year-Of-Publication': '',
//     'Publisher': '',
//     'Image-URL-S': '',
//   };

//   const [bookData, setBookData] = useState(initialBookData);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setBookData({ ...bookData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Send the bookData to the backend using a POST request
//     axios
//       .post('http://localhost:5551/add-book', bookData)
//       .then((response) => {
//         // Handle a successful response from the server, if needed
//         console.log('Book added successfully:', response.data);
//         // Clear the form fields after successful submission
//         setBookData(initialBookData);
//       })
//       .catch((error) => {
//         // Handle any errors that occur during the POST request
//         console.error('Error adding book:', error);
//         // You may want to display an error message to the user
//       });
//   };

//   return (
//     <div>
//       <h2>Add New Book</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Book Title:</label>
//           <input
//             type="text"
//             name="Book-Title"
//             value={bookData['Book-Title']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Book Author:</label>
//           <input
//             type="text"
//             name="Book-Author"
//             value={bookData['Book-Author']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Year of Publication:</label>
//           <input
//             type="text"
//             name="Year-Of-Publication"
//             value={bookData['Year-Of-Publication']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Publisher:</label>
//           <input
//             type="text"
//             name="Publisher"
//             value={bookData['Publisher']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Image URL (optional):</label>
//           <input
//             type="text"
//             name="Image-URL-S"
//             value={bookData['Image-URL-S']}
//             onChange={handleChange}
//           />
//         </div>
//         <button type="submit">Add Book</button>
//       </form>
//     </div>
//   );
// }

// export default AddBookForm;

// import React, { useState } from 'react';
// import axios from 'axios';
// import './AddBookForm.css'; // Import the CSS file

// function AddBookForm() {
//   const initialBookData = {
//     'Book-Title': '',
//     'Book-Author': '',
//     'Year-Of-Publication': '',
//     'Publisher': '',
//     'Image-URL-S': '',
//   };

//   const [bookData, setBookData] = useState(initialBookData);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setBookData({ ...bookData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Send the bookData to the backend using a POST request
//     axios
//       .post('http://localhost:5551/add-book', bookData)
//       .then((response) => {
//         // Handle a successful response from the server, if needed
//         console.log('Book added successfully:', response.data);
//         // Clear the form fields after successful submission
//         setBookData(initialBookData);
//       })
//       .catch((error) => {
//         // Handle any errors that occur during the POST request
//         console.error('Error adding book:', error);
//         // You may want to display an error message to the user
//       });
//   };

//   return (
//     <div className="form-container">
//       <h2 className="form-title">Add New Book</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="form-input">
//           <label className="form-label">Book Title:</label>
//           <input
//             type="text"
//             name="Book-Title"
//             value={bookData['Book-Title']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Book Author:</label>
//           <input
//             type="text"
//             name="Book-Author"
//             value={bookData['Book-Author']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Year of Publication:</label>
//           <input
//             type="text"
//             name="Year-Of-Publication"
//             value={bookData['Year-Of-Publication']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Publisher:</label>
//           <input
//             type="text"
//             name="Publisher"
//             value={bookData['Publisher']}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-input">
//           <label className="form-label">Image URL (optional):</label>
//           <input
//             type="text"
//             name="Image-URL-S"
//             value={bookData['Image-URL-S']}
//             onChange={handleChange}
//           />
//         </div>
//         <button type="submit" className="form-button">Add Book</button>
//       </form>
//     </div>
//   );
// }

// export default AddBookForm;
import React, { useState } from 'react';
import axios from 'axios';
import './AddBookForm.css'; // Import the CSS file

function AddBookForm() {
  const initialBookData = {
    'Book-Title': '',
    'Book-Author': '',
    'Year-Of-Publication': '',
    Publisher: '',
    'Image-URL-S': '',
  };

  const [bookData, setBookData] = useState(initialBookData);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData({ ...bookData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Send the bookData to the backend using a POST request
    axios
      .post('http://localhost:6001/add-book', bookData)
      .then((response) => {
        // Handle a successful response from the server
        console.log('Book added successfully:', response.data);
        setSuccessMessage('Book added successfully'); // Set success message
        setErrorMessage(''); // Clear error message
        // Clear the form fields after successful submission
        setBookData(initialBookData);
      })
      .catch((error) => {
        // Handle any errors that occur during the POST request
        console.error('Error adding book:', error);
        setErrorMessage('An error occurred while adding the book'); // Set error message
        setSuccessMessage(''); // Clear success message
      });
  };

  return (
    <div className = "big-contain">
      <br>
        </br>
      <br>
      </br>
      <br>
      </br>
      <br>
      </br>
    <div className="form-container">
      <h2 className="form-title">Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-input">
          <label className="form-label">Book Title:</label>
          <input
            type="text"
            name="Book-Title"
            value={bookData['Book-Title']}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-input">
          <label className="form-label">Book Author:</label>
          <input
            type="text"
            name="Book-Author"
            value={bookData['Book-Author']}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-input">
          <label className="form-label">Year of Publication:</label>
          <input
            type="text"
            name="Year-Of-Publication"
            value={bookData['Year-Of-Publication']}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-input">
          <label className="form-label">Publisher:</label>
          <input
            type="text"
            name="Publisher"
            value={bookData['Publisher']}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-input">
          <label className="form-label">Image URL (optional):</label>
          <input
            type="text"
            name="Image-URL-S"
            value={bookData['Image-URL-S']}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="form-button">
          Add Book
        </button>
      </form>
      {successMessage && <div className="success-message">{successMessage}</div>}
      {errorMessage && <div className="error-message">{errorMessage}</div>}
    </div>
    <br>
        </br>
      <br>
      </br>
      <br>
      </br>
      <br>
      </br>
    </div>
  );
}

export default AddBookForm;

