
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookSearch.css';

function BookSearch() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOption, setFilterOption] = useState('title');
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  const viewBookDetails = (book) => {
    console.log('View book details:', book);
    // You can implement your navigation logic here, e.g., using React Router
  };

  const handleSearch = () => {
    // Filter books based on the selected filter option and search term
    const filtered = books.filter((book) => {
      const searchTermLower = searchTerm.toLowerCase();
      if (filterOption === 'title') {
        return book['Book-Title'].toLowerCase().includes(searchTermLower);
      } else if (filterOption === 'author') {
        return book['Book-Author'].toLowerCase().includes(searchTermLower);
      }
      return false;
    });
    setFilteredBooks(filtered);
  };

  const handleBookClick = (book) => {
    setSelectedBook(book);
  };

  const closeModal = () => {
    setSelectedBook(null);
  };

  useEffect(() => {
    // Fetch books data from the backend API
    axios.get('http://localhost:5551/books')
      .then((response) => {
        const bookData = response.data;
        setBooks(bookData);
        // Initially, set filteredBooks to be all books
        setFilteredBooks(bookData);
      })
      .catch((error) => {
        console.error('Error fetching books:', error);
      });
  }, []);

  return (
    <div className="book-search-container">
      <h2 className='title-book'>Book Search</h2>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by Title or Author"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="filter-options"
          value={filterOption}
          onChange={(e) => setFilterOption(e.target.value)}
        >
          <option value="title">Title</option>
          <option value="author">Author</option>
        </select>
        <button className="search-button" onClick={handleSearch}>Search</button>
      </div>
      <div className="book-list">
        {filteredBooks.map((book, index) => (
          <div key={book['Book-Title']} className="book-item">
            <div className="book-box">
              <img
                src={book['Image-URL-S']}
                alt={book['Book-Title']}
                
              />
              <h3 className="book-title">{book['Book-Title']}</h3>
              <button className="view-button" onClick={() => handleBookClick(book)}>View</button>
            </div>
          </div>
        ))}
      </div>
      {selectedBook && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal}>
              &times;
            </span>
            <h3>{selectedBook['Book-Title']}</h3>
            <p>
              <strong>Author:</strong> {selectedBook['Book-Author']}
            </p>
            <p>
              <strong>Year of Publication:</strong> {selectedBook['Year-Of-Publication']}
            </p>
            <p>
              <strong>Publisher:</strong> {selectedBook['Publisher']}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookSearch;
