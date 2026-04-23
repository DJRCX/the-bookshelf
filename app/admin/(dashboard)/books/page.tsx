'use client';

import { useEffect, useState } from 'react';
import { bookService } from '@/services/bookService';
import { Book } from '@/types';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { BookTable } from '@/components/admin/BookTable';

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = () => {
    setBooks(bookService.getAllBooks());
  };

  const handleDeleteOne = (id: string) => {
    const deleted = bookService.deleteBook(id);
    if (!deleted) {
      toast.error('Book could not be deleted');
      return;
    }
    toast.success('Book deleted successfully');
    loadBooks();
  };

  const handleDeleteMany = (ids: string[]) => {
    const deletedCount = ids.reduce((count, id) => {
      return bookService.deleteBook(id) ? count + 1 : count;
    }, 0);
    if (deletedCount === 0) {
      toast.error('No books were deleted');
      return;
    }
    toast.success(`${deletedCount} book${deletedCount > 1 ? 's' : ''} deleted`);
    loadBooks();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold">Books</h1>
          <p className="text-sm text-muted-foreground">
            Manage your catalog with bulk selection and quick actions.
          </p>
        </div>
        <Button asChild className="bg-primary-900 hover:bg-primary-800">
          <Link href="/admin/books/new">
            <Plus size={18} className="mr-2" /> Add New Book
          </Link>
        </Button>
      </div>

      <BookTable
        books={books}
        onDeleteOne={handleDeleteOne}
        onDeleteMany={handleDeleteMany}
      />
    </div>
  );
}
