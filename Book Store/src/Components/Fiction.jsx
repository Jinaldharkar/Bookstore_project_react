
import fiction from '../fiction.json';
import BookCard from './BookCard';

export default function Fiction() {
  return (
    <div>

      <h1>
        Fiction Books
      </h1>

      <div>

        {fiction.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}

      </div>
    </div>
  );
}
