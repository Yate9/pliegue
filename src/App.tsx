import { FeaturedBooks } from './FeaturedBooks.js';
import { Catalog } from './Catalog.js';
import { loadBooks } from './books.js';
import type { Book } from './books.js';
import { BookDetail } from './BookDetail.js';
import { Cart } from './Cart.js';
import type { CartQuantities } from './Cart.js';

export function App() {
  const [route, setRoute] = React.useState(() => window.location.hash.slice(1) || '/');
  const [path, search = ''] = route.split('?');
  const params = new URLSearchParams(search);
  const [books, setBooks] = React.useState<Book[]>([]);
  const [status, setStatus] = React.useState<'loading' | 'ready' | 'error'>('loading');
  const [loadAttempt, setLoadAttempt] = React.useState(0);
  const main = React.useRef<HTMLElement>(null);
  const [quantities, setQuantities] = React.useState<CartQuantities>({});
  const cartCount = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);
  const selectedBook = books.find((book) => path === '/libro/' + book.id);

  React.useEffect(() => {
    const pageTitles: Record<string, string> = {
      '/': 'Inicio',
      '/catalogo': 'Catálogo',
      '/carrito': 'Carrito',
    };
    if (status === 'ready') {
      const title = pageTitles[path] ?? selectedBook?.title ?? 'Página no encontrada';
      document.title = title + ' · Pliegue';
    } else {
      document.title = 'Pliegue · Librería';
    }
  }, [path, status, selectedBook]);

  React.useEffect(() => {
    const controller = new AbortController();
    loadBooks(controller.signal).then((catalog) => {
      if (controller.signal.aborted) return;
      setBooks(catalog);
      setStatus('ready');
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error');
    });
    return () => controller.abort();
  }, [loadAttempt]);

  function retryCatalog() {
    setStatus('loading');
    setLoadAttempt((attempt) => attempt + 1);
  }

  React.useEffect(() => {
    function navigate() {
      setRoute(window.location.hash.slice(1) || '/');
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  function changeQuantity(id: string, delta: -1 | 1) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(1, (current[id] ?? 0) + delta),
    }));
  }

  function addToCart(id: string) {
    changeQuantity(id, 1);
  }

  function removeFromCart(id: string) {
    setQuantities((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  function renderContent() {
    if (status === 'loading') return <p role="status">Cargando libros…</p>;
    if (status === 'error') {
      return (
        <p role="alert">No se pudieron cargar los libros.{' '}
          <button type="button" onClick={retryCatalog}>Volver a intentar</button>
        </p>
      );
    }
    if (path === '/' || path === '/catalogo') {
      if (books.length === 0) return <p>Próximamente habrá nuevos libros.</p>;
      return path === '/'
        ? <FeaturedBooks books={books} />
        : <Catalog key={params.get('q') ?? ''} books={books} params={params} />;
    }
    if (path === '/carrito') {
      return (
        <Cart books={books} quantities={quantities}
          changeQuantity={changeQuantity} removeFromCart={removeFromCart}
          clearCart={() => setQuantities({})} />
      );
    }
    if (selectedBook) {
      const requestedCatalog = params.get('catalogo') ?? '#/catalogo';
      const catalogHref = requestedCatalog === '#/catalogo' || requestedCatalog.startsWith('#/catalogo?')
        ? requestedCatalog
        : '#/catalogo';
      return (
        <BookDetail book={selectedBook} quantity={quantities[selectedBook.id] ?? 0}
          addToCart={addToCart} catalogHref={catalogHref} />
      );
    }
    return (
      <section>
        <h1>Página no encontrada</h1>
        <a href="#/catalogo">Volver al catálogo</a>
      </section>
    );
  }

  return (
    <>
      <a className="skip-link" href="#contenido-principal" onClick={(event) => {
        event.preventDefault();
        main.current?.focus();
        main.current?.scrollIntoView({ block: 'start' });
      }}>Saltar al contenido principal</a>
      <header className="site-header">
        <div className="container header-content">
          <a className="wordmark" href="#/" aria-label="Pliegue, inicio">Pliegue</a>
          <nav className="main-nav" aria-label="Navegación principal">
            <a href="#/" aria-current={path === '/' ? 'page' : undefined}>Inicio</a>
            <a href="#/catalogo" aria-current={path === '/catalogo' ? 'page' : undefined}>Catálogo</a>
            <a href="#/carrito" aria-current={path === '/carrito' ? 'page' : undefined}>
              Carrito ({cartCount})
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido-principal" className="container main-content" ref={main} tabIndex={-1}>
        {path === '/' && (
        <section className="introduction" aria-labelledby="welcome-title">
          <h1 id="welcome-title">Tu próxima gran lectura.</h1>
          <p>
            Pliegue es una librería independiente de narrativa, poesía y ensayo.
            Un lugar para descubrir historias, conocer otras miradas y encontrar
            un libro al que quieras volver.
          </p>
        </section>
        )}
        {path === '/catalogo' && <h1>Catálogo</h1>}
        {renderContent()}
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Pliegue · Librería ficticia</p>
        </div>
      </footer>
    </>
  );
}
