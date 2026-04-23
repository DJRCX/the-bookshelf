import { Book } from '@/types';
import { storage } from '@/lib/localStorage';
import { STORAGE_KEYS } from '@/lib/constants';
import { nanoid } from 'nanoid';

export const bookService = {
  getAllBooks: (): Book[] => {
    return storage.get<Book[]>(STORAGE_KEYS.BOOKS, []);
  },

  getBookById: (id: string): Book | undefined => {
    const books = bookService.getAllBooks();
    return books.find((b) => b.id === id);
  },

  createBook: (data: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>): Book => {
    const books = bookService.getAllBooks();
    const newBook: Book = {
      ...data,
      id: nanoid(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    storage.set(STORAGE_KEYS.BOOKS, [...books, newBook]);
    return newBook;
  },

  updateBook: (id: string, data: Partial<Book>): Book | undefined => {
    const books = bookService.getAllBooks();
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) return undefined;

    const updatedBook: Book = {
      ...books[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    books[index] = updatedBook;
    storage.set(STORAGE_KEYS.BOOKS, books);
    return updatedBook;
  },

  deleteBook: (id: string): boolean => {
    const books = bookService.getAllBooks();
    const filtered = books.filter((b) => b.id !== id);
    if (filtered.length === books.length) return false;
    storage.set(STORAGE_KEYS.BOOKS, filtered);
    return true;
  },

  searchBooks: (query: string): Book[] => {
    const books = bookService.getAllBooks();
    const q = query.toLowerCase();
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.includes(q)
    );
  },

  getFeaturedBooks: (): Book[] => {
    return bookService.getAllBooks().filter((b) => b.isFeatured && b.status === 'available');
  },

  getNewArrivals: (limit = 8): Book[] => {
    return bookService
      .getAllBooks()
      .filter((b) => b.status === 'available')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  },

  getBestSellers: (limit = 8): Book[] => {
    return bookService
      .getAllBooks()
      .filter((b) => b.isBestSeller && b.status === 'available')
      .slice(0, limit);
  },
};
