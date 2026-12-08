export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  pages: number;
  priceCents: number;
  description: string;
  format: string;
  language: string;
  image: string;
  coverIndex: number;
  featured: boolean;
}

const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

export function formatPrice(cents: number) {
  return euros.format(cents / 100);
}

function isBook(value: unknown): value is Book {
  if (value === null || typeof value !== 'object') return false;
  const book = value as Record<string, unknown>;
  const textFields = ['id', 'title', 'author', 'genre', 'description', 'format', 'language', 'image'];
  const hasTextFields = textFields.every((field) => {
    const text = book[field];
    return typeof text === 'string' && text.trim().length > 0;
  });

  return hasTextFields
    && typeof book.pages === 'number' && Number.isSafeInteger(book.pages) && book.pages > 0
    && typeof book.priceCents === 'number' && Number.isSafeInteger(book.priceCents) && book.priceCents >= 0
    && typeof book.coverIndex === 'number' && Number.isInteger(book.coverIndex)
    && book.coverIndex >= 0 && book.coverIndex < 12
    && typeof book.featured === 'boolean';
}

export async function loadBooks(signal: AbortSignal): Promise<Book[]> {
  const response = await fetch('./data/books.json', { signal });
  if (!response.ok) {
    throw new Error('No se pudo cargar el catálogo.');
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isBook)) {
    throw new Error('El catálogo contiene datos incompletos o incorrectos.');
  }
  const ids = new Set(data.map((book) => book.id));
  if (ids.size !== data.length) {
    throw new Error('El catálogo contiene identificadores de libros repetidos.');
  }
  return data;
}
