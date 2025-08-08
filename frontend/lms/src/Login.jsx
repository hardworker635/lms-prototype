
import React, { useState } from 'react';
import './Login.css'; // Import your CSS file
import axios from 'axios'; // Import Axios
import RegistrationPage from './RegistrationPage';
import { Link } from "react-router-dom";
import Navbar from "./pages/Navbar";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // Add state for the message

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Send the email and password to the backend
      const response = await axios.post('http://localhost:5501/login', {
        email: email,
        password: password,
      });

      // Handle the response (e.g., show a success message)
      setMessage(response.data.message);
      
      // Clear the form fields
      setEmail('');
      setPassword('');
    } catch (error) {
      // Handle errors (e.g., show an error message)
      console.error('Login error:', error);
      setMessage('An error occurred while processing your request.');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <div className="form-group">
          <label htmlFor="email" class = "heading">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password" class = "heading">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="login-button">
          Login
        </button>
      </form>
      <div className="signup-link">
        Don't have an account? <a href = "/register">Sign Up</a>
      </div>
      {message && <div className="message">{message}</div>} {/* Display the message */}
    </div>
  );
}



export default Login;
