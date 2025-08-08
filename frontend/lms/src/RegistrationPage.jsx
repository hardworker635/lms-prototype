// import React, { useState } from 'react';
// import axios from 'axios';
// import './RegistrationPage.css'; // Import your CSS file

// function RegistrationPage() {
//   // Define state variables for form fields
//   const [formData, setFormData] = useState({
//     name: '',
//     password: '',
//     email: '',
//     contactNo: '',
//     gender: 'male', // Default gender value
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Send registration data to the server
//       const response = await axios.post('http://localhost:5001/register', formData);
//       console.log('Registration response:', response.data);
//     } catch (error) {
//       console.error('Error registering user:', error);
//     }
//   };

//   return (
//     <div className="registration-container">
//       <h2>Registration</h2>
//       <form onSubmit={handleSubmit} className="registration-form">
//         <div className="form-group">
//           <label htmlFor="name">Name:</label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="password">Password:</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="email">Email:</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="contactNo">Contact Number:</label>
//           <input
//             type="tel"
//             id="contactNo"
//             name="contactNo"
//             value={formData.contactNo}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="gender">Gender:</label>
//           <select
//             id="gender"
//             name="gender"
//             value={formData.gender}
//             onChange={handleChange}
//             required
//           >
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Other</option>
//           </select>
//         </div>
//         <button type="submit" className="submit-button">
//           Register
//         </button>
//       </form>
//     </div>
//   );
// }

// export default RegistrationPage;
// import React, { useState } from 'react';
// import axios from 'axios';
// import './RegistrationPage.css'; // Import your CSS file

// function RegistrationPage() {
//   // Define state variables for form fields and success message
//   const [formData, setFormData] = useState({
//     name: '',
//     password: '',
//     email: '',
//     contactNo: '',
//     gender: 'male', // Default gender value
//   });

//   const [successMessage, setSuccessMessage] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Send registration data to the server
//       const response = await axios.post('http://localhost:5001/register', formData);
//       console.log('Registration response:', response.data);

//       // Display success message and clear the form
//       setSuccessMessage('User added successfully');
//       setFormData({
//         name: '',
//         password: '',
//         email: '',
//         contactNo: '',
//         gender: 'male',
//       });

//       // Refresh the page (you can use window.location.reload() or React Router's history)
//       window.location.reload();
//     } catch (error) {
//       console.error('Error registering user:', error);
//     }
//   };

//   return (
//     <div className="registration-container">
//       <h2>Registration</h2>
//       <form onSubmit={handleSubmit} className="registration-form">
//         <div className="form-group">
//           <label htmlFor="name">Name:</label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         {/* ... (other form fields) */}
//         <button type="submit" className="submit-button">
//           Register
//         </button>
//       </form>
//       {successMessage && <div className="success-message">{successMessage}</div>}
//     </div>
//   );
// }

// export default RegistrationPage;
import React, { useState } from 'react';
import axios from 'axios';
import './RegistrationPage.css'; // Import your CSS file

function RegistrationPage() {
  // Define state variables for form fields and success message
  const [formData, setFormData] = useState({
    name: '',
    password: '',
    email: '',
    contactNo: '',
    gender: 'male', // Default gender value
  });

  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send registration data to the server
      const response = await axios.post('http://localhost:5001/register', formData);
      console.log('Registration response:', response.data);

      // Display success message and clear the form
      setSuccessMessage('User added successfully');
      setFormData({
        name: '',
        password: '',
        email: '',
        contactNo: '',
        gender: 'male',
      });

      // Refresh the page (you can use window.location.reload() or React Router's history)
      window.location.reload();
    } catch (error) {
      console.error('Error registering user:', error);
    }
  };

  return (
    <div className="registration-container">
      <h2>Registration</h2>
      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="contactNo">Contact Number:</label>
          <input
            type="tel"
            id="contactNo"
            name="contactNo"
            value={formData.contactNo}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="gender">Gender:</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <button type="submit" className="submit-button">
          Register
        </button>
      </form>
      {successMessage && <div className="success-message">{successMessage}</div>}
    </div>
  );
}

export default RegistrationPage;
