import { Cover } from './Cover.js';
import { formatPrice } from './books.js';
import type { Book } from './books.js';

export type CartQuantities = Record<string, number>;

export function Cart({ books, quantities }: { books: Book[]; quantities: CartQuantities }) {
  const selectedBooks = books.filter((book) => quantities[book.id] > 0);
  const total = selectedBooks.reduce((sum, book) => sum + book.priceCents * quantities[book.id], 0);

  return (
    <section aria-labelledby="cart-title">
      <h1 id="cart-title">Carrito</h1>
      {selectedBooks.length === 0 ? (
        <p>Tu carrito está vacío. <a href="#/catalogo">Explorar catálogo</a></p>
      ) : (
        <>
          <ul className="cart-list" aria-label="Libros en el carrito">
            {selectedBooks.map((book) => (
              <li className="cart-item" key={book.id}>
                <div className="cart-cover"><Cover book={book} /></div>
                <div className="cart-book">
                  <a href={'#/libro/' + book.id}>{book.title}</a>
                  <p>{book.author}</p>
                  <p>{formatPrice(book.priceCents)} por ejemplar</p>
                  <p>Cantidad: {quantities[book.id]}</p>
                </div>
                <strong className="cart-subtotal">{formatPrice(book.priceCents * quantities[book.id])}</strong>
              </li>
            ))}
          </ul>
          <p className="cart-total">Total <strong>{formatPrice(total)}</strong></p>
          <a className="back-link" href="#/catalogo">Seguir explorando el catálogo</a>
        </>
      )}
    </section>
  );
}
