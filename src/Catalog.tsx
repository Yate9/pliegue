import { BookGrid } from './BookGrid.js';
import type { Book } from './books.js';

const pageSize = 6;

function normalize(text: string) {
  return text.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function catalogLink(query: string, page: number) {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (page > 1) params.set('pagina', String(page));
  return '#/catalogo' + (params.size ? '?' + params.toString() : '');
}

export function Catalog({ books, params }: { books: Book[]; params: URLSearchParams }) {
  const query = (params.get('q') ?? '').trim();
  const [input, setInput] = React.useState(query);
  const term = normalize(query);
  const matches = books.filter((book) =>
    normalize(book.title).includes(term) || normalize(book.description).includes(term),
  );
  const pageCount = Math.ceil(matches.length / pageSize);
  const requestedPage = Number(params.get('pagina') ?? '1');
  const page = Number.isInteger(requestedPage)
    ? Math.max(1, Math.min(requestedPage, pageCount))
    : 1;
  const visibleBooks = matches.slice((page - 1) * pageSize, page * pageSize);

  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    setInput(text);
    window.location.hash = catalogLink(text, 1);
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
      {query && <a className="back-link" href={catalogLink('', 1)}>Mostrar todos los libros</a>}
      {matches.length > 0
        ? <BookGrid books={visibleBooks} catalogHref={catalogLink(query, page)} />
        : <p>No se encontraron libros. Prueba con otra palabra del título o la descripción.</p>}
      {pageCount > 1 && (
        <nav className="pagination" aria-label="Páginas del catálogo">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
            <a key={number} aria-label={'Página ' + number} href={catalogLink(query, number)}
              aria-current={page === number ? 'page' : undefined}
            >{number}</a>
          ))}
        </nav>
      )}
    </>
  );
}
