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

export async function loadBooks(signal: AbortSignal): Promise<Book[]> {
  const response = await fetch('./data/books.json', { signal });
  if (!response.ok) {
    throw new Error('No se pudo cargar el catálogo.');
  }
  return response.json();
}
