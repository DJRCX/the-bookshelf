'use client';

import { useEffect, useState } from 'react';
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
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const foundBook = bookService.getBookById(id as string);
    if (foundBook) {
      setBook(foundBook);
    } else {
      toast.error('Book not found');
      router.push('/admin/books');
    }
    setIsLoading(false);
  }, [id, router]);

  const onSubmit = (values: BookSchema) => {
    const success = bookService.updateBook(id as string, values);
    if (success) {
      toast.success('Book updated successfully');
      router.push('/admin/books');
    } else {
      toast.error('Failed to update book');
    }
  };

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;
  if (!book) return null;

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
