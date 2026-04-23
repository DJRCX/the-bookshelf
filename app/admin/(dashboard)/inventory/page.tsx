'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Book } from '@/types';
import { bookService } from '@/services/bookService';
import { formatPrice } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';

const getStatusFromQuantity = (quantity: number): Book['status'] => {
  if (quantity <= 0) return 'out-of-stock';
  if (quantity < 5) return 'low-stock';
  return 'available';
};

export default function AdminInventoryPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState('');
  const [draftQuantities, setDraftQuantities] = useState<Record<string, string>>({});

  const loadBooks = () => {
    const allBooks = bookService
      .getAllBooks()
      .slice()
      .sort((a, b) => a.stockQuantity - b.stockQuantity);
    setBooks(allBooks);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return books;
    return books.filter((book) => {
      return (
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery) ||
        book.isbn.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [books, query]);

  const handleSave = (book: Book) => {
    const rawValue = draftQuantities[book.id];
    const value = rawValue === undefined ? book.stockQuantity : Number(rawValue);

    if (!Number.isFinite(value) || value < 0) {
      toast.error('Stock quantity must be a non-negative number');
      return;
    }

    bookService.updateBook(book.id, {
      stockQuantity: value,
      status: getStatusFromQuantity(value),
    });
    toast.success('Inventory updated');
    setDraftQuantities((prev) => {
      const next = { ...prev };
      delete next[book.id];
      return next;
    });
    loadBooks();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">Inventory</h1>
        <p className="text-sm text-muted-foreground">Track stock levels and update quantity inline.</p>
      </div>

      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title, author, or ISBN..."
          className="pl-9"
        />
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-stone-50/70">
              <TableHead>Title</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Update Quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBooks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-muted-foreground">
                  No books found.
                </TableCell>
              </TableRow>
            ) : (
              filteredBooks.map((book) => {
                const draft = draftQuantities[book.id];
                const draftValue = draft ?? String(book.stockQuantity);
                const stockClass =
                  book.stockQuantity <= 0
                    ? 'bg-red-50'
                    : book.stockQuantity < 5
                      ? 'bg-amber-50'
                      : '';

                return (
                  <TableRow key={book.id} className={stockClass}>
                    <TableCell>
                      <div className="max-w-[280px]">
                        <p className="truncate font-medium">{book.title}</p>
                        <p className="truncate text-xs text-muted-foreground">{book.author}</p>
                      </div>
                    </TableCell>
                    <TableCell>{formatPrice(book.price)}</TableCell>
                    <TableCell className={book.stockQuantity < 5 ? 'font-semibold text-amber-700' : ''}>
                      {book.stockQuantity}
                    </TableCell>
                    <TableCell className="w-44">
                      <Input
                        type="number"
                        min={0}
                        value={draftValue}
                        onChange={(event) => {
                          setDraftQuantities((prev) => ({
                            ...prev,
                            [book.id]: event.target.value,
                          }));
                        }}
                      />
                    </TableCell>
                    <TableCell className="capitalize">{book.status.replace('-', ' ')}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" onClick={() => handleSave(book)}>
                        Save
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
