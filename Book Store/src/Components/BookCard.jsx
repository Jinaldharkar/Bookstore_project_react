
import React from 'react';
import './BookCard.css';

function BookCard({ book }) {
  return (
    <div className="book-card">

      <img src={book.img} alt={book.title} className="book-img" />

      <h2>{book.title}</h2>

      <p>
        <strong>Author:</strong> {book.author}
      </p>

      <p>
        <strong>Year:</strong> {book.year}
      </p>

      <p className="book-price">
        ₹{book.price}
      </p>

      <button className="buy-btn">
        Buy Now
      </button>

    </div>
  );
}

export default BookCard;
