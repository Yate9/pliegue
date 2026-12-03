import { BookGrid } from './BookGrid.js';
import type { Book } from './books.js';

export function FeaturedBooks({ books }: { books: Book[] }) {
  return (
    <section className="featured" aria-labelledby="featured-title">
      <h2 id="featured-title">Libros destacados</h2>
      <BookGrid books={books.filter((book) => book.featured)} />
    </section>
  );
}
