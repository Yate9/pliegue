import { FeaturedBooks } from './FeaturedBooks.js';

export function App() {
  return (
    <>
      <header className="site-header">
        <div className="container">
          <a className="wordmark" href="./" aria-label="Pliegue, inicio">Pliegue</a>
        </div>
      </header>

      <main className="container main-content">
        <section className="introduction" aria-labelledby="welcome-title">
          <h1 id="welcome-title">Tu próxima gran lectura.</h1>
          <p>
            Pliegue es una librería independiente de narrativa, poesía y ensayo.
            Un lugar para descubrir historias, conocer otras miradas y encontrar
            un libro al que quieras volver.
          </p>
        </section>
        <FeaturedBooks />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Pliegue · Librería ficticia</p>
        </div>
      </footer>
    </>
  );
}
