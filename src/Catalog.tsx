import { BookGrid } from './BookGrid.js';
import type { Book } from './books.js';

const pageSize = 6;

function normalize(text: string) {
  return text.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

export function Catalog({ books }: { books: Book[] }) {
  const [input, setInput] = React.useState('');
  const [query, setQuery] = React.useState('');
  const [selectedPage, setSelectedPage] = React.useState(1);
  const term = normalize(query);
  const matches = books.filter((book) =>
    normalize(book.title).includes(term) || normalize(book.description).includes(term),
  );
  const pageCount = Math.ceil(matches.length / pageSize);
  const page = Math.min(selectedPage, Math.max(1, pageCount));
  const visibleBooks = matches.slice((page - 1) * pageSize, page * pageSize);

  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(input.trim());
    setSelectedPage(1);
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
        {pageCount > 1 && <> · Página {page} de {pageCount}</>}
      </p>
      {matches.length > 0
        ? <BookGrid books={visibleBooks} />
        : <p>No se encontraron libros. Prueba con otra palabra del título o la descripción.</p>}
      {pageCount > 1 && (
        <nav className="pagination" aria-label="Páginas del catálogo">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
            <button type="button" key={number} aria-label={'Página ' + number}
              aria-current={page === number ? 'page' : undefined}
              onClick={() => setSelectedPage(number)}>{number}</button>
          ))}
        </nav>
      )}
    </>
  );
}
