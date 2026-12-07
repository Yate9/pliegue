import type { Book } from './books.js';

export function Cover({ book }: { book: Book }) {
  return (
    <div className="cover" aria-hidden="true">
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
  );
}
