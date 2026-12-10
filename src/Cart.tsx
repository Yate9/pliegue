import { Cover } from './Cover.js';
import { formatPrice } from './books.js';
import type { Book } from './books.js';

export type CartQuantities = Record<string, number>;

interface CartProps {
  books: Book[];
  quantities: CartQuantities;
  changeQuantity: (id: string, delta: -1 | 1) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export function Cart({ books, quantities, changeQuantity, removeFromCart, clearCart }: CartProps) {
  const heading = React.useRef<HTMLHeadingElement>(null);
  const [message, setMessage] = React.useState('');
  const selectedBooks = books.filter((book) => quantities[book.id] > 0);
  const total = selectedBooks.reduce((sum, book) => sum + book.priceCents * quantities[book.id], 0);

  return (
    <section aria-labelledby="cart-title">
      <h1 id="cart-title" ref={heading} tabIndex={-1}>Carrito</h1>
      <p className="cart-message" role="status">{message}</p>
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
                  <div className="cart-quantity" role="group" aria-label={'Cantidad de ' + book.title}>
                    <button type="button" aria-label={'Disminuir cantidad de ' + book.title}
                      disabled={quantities[book.id] === 1}
                      onClick={() => changeQuantity(book.id, -1)}>−</button>
                    <output aria-label={'Ejemplares de ' + book.title}>{quantities[book.id]}</output>
                    <button type="button" aria-label={'Aumentar cantidad de ' + book.title}
                      onClick={() => changeQuantity(book.id, 1)}>+</button>
                  </div>
                  <button className="remove-from-cart" type="button"
                    aria-label={'Eliminar ' + book.title} onClick={() => {
                      if (window.confirm('¿Quieres eliminar todos los ejemplares de «' + book.title + '» del carrito?')) {
                        removeFromCart(book.id);
                        setMessage('Se han eliminado todos los ejemplares de «' + book.title + '» del carrito.');
                        heading.current?.focus();
                      }
                    }}>Eliminar</button>
                </div>
                <strong className="cart-subtotal">{formatPrice(book.priceCents * quantities[book.id])}</strong>
              </li>
            ))}
          </ul>
          <p className="cart-total" aria-live="polite">Total <strong>{formatPrice(total)}</strong></p>
          <div className="cart-checkout">
            <p id="checkout-note">Compra de demostración: no se realizará ningún cobro ni envío.</p>
            <button className="checkout-button" type="button" aria-describedby="checkout-note"
              onClick={() => {
                if (window.confirm('¿Quieres finalizar esta compra ficticia por ' + formatPrice(total)
                  + '? No se realizará ningún cobro ni envío.')) {
                  clearCart();
                  setMessage('¡Compra ficticia finalizada! Total simulado: ' + formatPrice(total)
                    + '. No se ha realizado ningún cobro ni envío.');
                  heading.current?.focus();
                }
              }}>Finalizar compra ficticia</button>
          </div>
          <button className="remove-from-cart" type="button" onClick={() => {
            if (window.confirm('¿Quieres vaciar el carrito y eliminar todos los libros y sus ejemplares?')) {
              clearCart();
              setMessage('Carrito vaciado.');
              heading.current?.focus();
            }
          }}>Vaciar carrito</button>
          <a className="back-link" href="#/catalogo">Seguir explorando el catálogo</a>
        </>
      )}
    </section>
  );
}
