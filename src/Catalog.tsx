import { BookGrid } from './BookGrid.js';
import type { Book } from './books.js';

function normalize(text: string) {
  return text.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

export function Catalog({ books }: { books: Book[] }) {
  const [input, setInput] = React.useState('');
  const [query, setQuery] = React.useState('');
  const term = normalize(query);
  const matches = books.filter((book) =>
    normalize(book.title).includes(term) || normalize(book.description).includes(term),
  );

  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(input.trim());
  }

  return (
    <>
      <form className="catalog-search" role="search" onSubmit={search}>
        <label htmlFor="book-search">Busca por título o descripción</label>
        <div className="search-controls">
          <input id="book-search" type="search" value={input}
            onChange={(event) => setInput(event.target.value)} />
          <button type="submit">Buscar</button>
        </div>
      </form>
      <p className="search-results" role="status">
        {matches.length === 1 ? '1 libro' : matches.length + ' libros'}
        {query && <> para «{query}»</>}
      </p>
      {matches.length > 0
        ? <BookGrid books={matches} />
        : <p>No se encontraron libros. Prueba con otra palabra del título o la descripción.</p>}
    </>
  );
}
