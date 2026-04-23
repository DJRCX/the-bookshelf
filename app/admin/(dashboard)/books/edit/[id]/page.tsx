'use client';

import { useMemo } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { BookForm } from '@/components/admin/BookForm';
import { bookService } from '@/services/bookService';
import { BookSchema } from '@/lib/validators';
import { Book } from '@/types';
import { toast } from 'sonner';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditBookPage() {
  const { id } = useParams();
  const router = useRouter();
  const book = useMemo<Book | null>(() => {
    if (!id) return null;
    return bookService.getBookById(String(id)) || null;
  }, [id]);

  const onSubmit = (values: BookSchema) => {
    if (!id) {
      toast.error('Invalid book id');
      return;
    }
    const success = bookService.updateBook(String(id), values);
    if (success) {
      toast.success('Book updated successfully');
      router.push('/admin/books');
    } else {
      toast.error('Failed to update book');
    }
  };

  if (!book) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-muted-foreground">Book not found.</p>
        <Link href="/admin/books" className="text-primary-900 underline-offset-4 hover:underline">
          Back to Books
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link href="/admin/books" className="flex items-center text-sm text-muted-foreground hover:text-primary-900 mb-2 transition-colors">
            <ChevronLeft size={16} className="mr-1" /> Back to Books
          </Link>
          <h1 className="text-3xl font-bold font-serif">Edit Book: {book.title}</h1>
        </div>
      </div>

      <div className="bg-white rounded-2xl border p-8 shadow-sm">
        <BookForm initialData={book} onSubmit={onSubmit} />
      </div>
    </div>
  );
}
