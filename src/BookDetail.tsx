import { Cover } from './Cover.js';
import { formatPrice } from './books.js';
import type { Book } from './books.js';

interface BookDetailProps {
  book: Book;
  quantity: number;
  addToCart: (id: string) => void;
  catalogHref: string;
}

export function BookDetail({ book, quantity, addToCart, catalogHref }: BookDetailProps) {
  return (
    <section aria-labelledby="book-title">
      <a className="back-link" href={catalogHref}>← Volver al catálogo</a>
      <div className="book-detail">
        <div className="detail-stage"><Cover book={book} /></div>
        <div className="detail-copy">
          <h1 id="book-title">{book.title}</h1>
          <p className="detail-author">{book.author}</p>
          <p className="detail-price">{formatPrice(book.priceCents)}</p>
          <p>{book.description}</p>
          <button className="add-to-cart" type="button" onClick={() => addToCart(book.id)}>
            Añadir al carrito
          </button>
          <p className="cart-feedback" role="status">
            {quantity > 0 && <>Ejemplares en el carrito: {quantity}. <a href="#/carrito">Ver carrito</a></>}
          </p>
          <dl className="book-specifications">
            <div><dt>Género</dt><dd>{book.genre}</dd></div>
            <div><dt>Formato</dt><dd>{book.format}</dd></div>
            <div><dt>Páginas</dt><dd>{book.pages}</dd></div>
            <div><dt>Idioma</dt><dd>{book.language}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
