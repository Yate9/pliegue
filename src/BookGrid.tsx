import { formatPrice } from './books.js';
import type { Book } from './books.js';
import { Cover } from './Cover.js';

export function BookGrid({ books }: { books: Book[] }) {
  return (
    <ul className="book-grid">
      {books.map((book) => (
        <li className="book-card" key={book.id}>
          <a className="book-link" href={'#/libro/' + book.id}>
            <div className="book-stage"><Cover book={book} /></div>
            <h3>{book.title}</h3>
          </a>
          <p className="book-author">{book.author}</p>
          <p className="book-price">{formatPrice(book.priceCents)}</p>
        </li>
      ))}
    </ul>
  );
}
