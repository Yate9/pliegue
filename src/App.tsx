import { FeaturedBooks } from './FeaturedBooks.js';
import { BookGrid } from './BookGrid.js';
import { loadBooks } from './books.js';
import type { Book } from './books.js';

export function App() {
  const [route, setRoute] = React.useState(() => window.location.hash.slice(1) || '/');
  const [books, setBooks] = React.useState<Book[]>([]);
  const [status, setStatus] = React.useState<'loading' | 'ready' | 'error'>('loading');
  const main = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const controller = new AbortController();
    loadBooks(controller.signal).then((catalog) => {
      setBooks(catalog);
      setStatus('ready');
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error');
    });
    return () => controller.abort();
  }, []);

  React.useEffect(() => {
    function navigate() {
      setRoute(window.location.hash.slice(1) || '/');
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  function renderBooks(featured: boolean) {
    if (status === 'loading') return <p role="status">Cargando libros…</p>;
    if (status === 'error') {
      return <p role="alert">No se pudieron cargar los libros. <button type="button" onClick={() => window.location.reload()}>Volver a intentar</button></p>;
    }
    if (books.length === 0) return <p>Próximamente habrá nuevos libros.</p>;
    return featured ? <FeaturedBooks books={books} /> : <BookGrid books={books} />;
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-content">
          <a className="wordmark" href="#/" aria-label="Pliegue, inicio">Pliegue</a>
          <nav className="main-nav" aria-label="Navegación principal">
            <a href="#/" aria-current={route === '/' ? 'page' : undefined}>Inicio</a>
            <a href="#/catalogo" aria-current={route === '/catalogo' ? 'page' : undefined}>Catálogo</a>
          </nav>
        </div>
      </header>

      <main className="container main-content" ref={main} tabIndex={-1}>
        {route === '/' && <>
        <section className="introduction" aria-labelledby="welcome-title">
          <h1 id="welcome-title">Tu próxima gran lectura.</h1>
          <p>
            Pliegue es una librería independiente de narrativa, poesía y ensayo.
            Un lugar para descubrir historias, conocer otras miradas y encontrar
            un libro al que quieras volver.
          </p>
        </section>
        {renderBooks(true)}
        </>}
        {route === '/catalogo' && (
          <section aria-labelledby="catalog-title">
            <h1 id="catalog-title">Catálogo</h1>
            {renderBooks(false)}
          </section>
        )}
        {route !== '/' && route !== '/catalogo' && (
          <section>
            <h1>Página no encontrada</h1>
            <a href="#/">Volver al inicio</a>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Pliegue · Librería ficticia</p>
        </div>
      </footer>
    </>
  );
}
