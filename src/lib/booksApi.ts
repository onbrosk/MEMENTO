export type BookVolume = {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    publishedDate?: string;
    pageCount?: number;
    language?: string;
    imageLinks?: { thumbnail?: string; smallThumbnail?: string };
  };
};

export type BooksResponse = {
  totalItems: number;
  items?: BookVolume[];
};

export async function searchBooks(query: string): Promise<BooksResponse> {
  if (!query.trim()) return { totalItems: 0, items: [] };

  const res = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&key=REDACTED_GOOGLE_API_KEY`,
  );
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || `Request failed: ${res.status}`);
  }

  return res.json();
}

export async function findBookByIsbn(isbn: string): Promise<BookVolume | null> {
  const response = await searchBooks(`isbn:${isbn}`);
  return response.items?.[0] ?? null;
}
