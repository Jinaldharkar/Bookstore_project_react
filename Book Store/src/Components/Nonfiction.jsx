
import nonfiction from '../nonfiction.json';
import BookCard from './BookCard';

export default function NonFiction() {
  return (
    <div style={{ padding: "20px" }}>

      <h1 style={{ textAlign: "center" }}>
        Non-Fiction Books
      </h1>

      <div>


        {nonfiction.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}

      </div>
    </div>
  );
}
