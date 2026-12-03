import { formatPrice, loadBooks } from './books.js';
import type { Book } from './books.js';

export function FeaturedBooks() {
  const [books, setBooks] = React.useState<Book[]>([]);
  const [status, setStatus] = React.useState<'loading' | 'ready' | 'error'>('loading');

  React.useEffect(() => {
    const controller = new AbortController();

    loadBooks(controller.signal).then((catalog) => {
      setBooks(catalog.filter((book) => book.featured));
      setStatus('ready');
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error');
    });

    return () => controller.abort();
  }, []);

  return (
    <section className="featured" aria-labelledby="featured-title">
      <h2 id="featured-title">Libros destacados</h2>
      {status === 'loading' && <p role="status">Cargando libros…</p>}
      {status === 'error' && (
        <p role="alert">No se pudieron cargar los libros. <a href="./">Volver a intentar</a></p>
      )}
      {status === 'ready' && books.length === 0 && <p>Próximamente habrá nuevos libros destacados.</p>}
      {status === 'ready' && (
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
      )}
    </section>
  );
}
