import React from 'react';
import RegistrationPage from './RegistrationPage';


import Login from './Login';
import BookSearch from './pages/BookSearch';
import AdminOptions  from './pages/AdminOptions';
import AddBookForm from './pages/AddBookForm';

import Navbar from './pages/Navbar';




function App() {
  return (
    <>
      <Navbar/>
      <Login/>
      <RegistrationPage/>
      <AddBookForm/>
      <BookSearch/>
    </>
    
  );
}




export default App;


