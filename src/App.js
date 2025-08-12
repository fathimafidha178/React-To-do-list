import React, { useState } from "react";
import "./App.css";

function App() {
  const [date, setDate] = useState("");
  const [bookName, setBookName] = useState("");

  const [availableBooks, setAvailableBooks] = useState([]);

  const [boughtBooks, setBoughtBooks] = useState([]);
  
  const [returnedBooks, setReturnedBooks] = useState([]);

  const addBook = () => {
    if (date && bookName) {
      setAvailableBooks([...availableBooks, { date, bookName }]);
      setDate("");
      setBookName("");
    }
  };

  const buyBook = (index) => {
    const book = availableBooks[index];
    setBoughtBooks([...boughtBooks, book]);
    setAvailableBooks(availableBooks.filter((_, i) => i !== index));
  };

  const returnBook = (index) => {
    const book = boughtBooks[index];
    setReturnedBooks([...returnedBooks, book]);
    setBoughtBooks(boughtBooks.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1 className="color">Book Management</h1>

      <div className="add-column">
        
        <div className="add-item">
          <h3>Add Book</h3>
          <form onSubmit={(e) => { e.preventDefault(); addBook(); }}>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)}  required />


            <input type="text" placeholder="Book Name" value={bookName} onChange={(e) => setBookName(e.target.value)} required />
            <button type="submit" >Add</button>
          </form>
        </div>

       
        <div className="available-item">
          <h3> Available Books</h3>
          {availableBooks.map((book, index) => (
            <div key={index} className=" buy-book">
              <span>{book.date} - {book.bookName}</span>
              <button onClick={() => buyBook(index)}>Buy</button>
            </div>
          ))}
        </div>

      
        <div className="bought-item">
          <h3> Bought Books</h3>
          {boughtBooks.map((book, index) => (
            <div key={index} className="bought-book">
              <span>{book.date} - {book.bookName}</span>
              <button onClick={() => returnBook(index)}>Return</button>
            </div>
          ))}
        </div>

      
        <div className="return-item">
          <h3> Returned Books</h3>
          {returnedBooks.map((book, index) => (
            <div key={index} className="return-book">
              <span>{book.date} - {book.bookName}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
