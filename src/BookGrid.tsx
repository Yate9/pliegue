import { formatPrice } from './books.js';
import type { Book } from './books.js';

export function BookGrid({ books }: { books: Book[] }) {
  return (
    <ul className="book-grid">
      {books.map((book) => (
        <li className="book-card" key={book.id}>
          <div className="book-stage" aria-hidden="true">
            <div className="cover">
              <img src={book.image} alt="" width="1122" height="1402"
                style={{
                  left: -(book.coverIndex % 4) * 100 + '%',
                  top: -Math.floor(book.coverIndex / 4) * 100 + '%',
                }} />
              <span className="cover-lettering">
                <strong>{book.title}</strong>
                <small>{book.author}</small>
              </span>
            </div>
          </div>
          <h3>{book.title}</h3>
          <p className="book-author">{book.author}</p>
          <p className="book-price">{formatPrice(book.priceCents)}</p>
        </li>
      ))}
    </ul>
  );
}
