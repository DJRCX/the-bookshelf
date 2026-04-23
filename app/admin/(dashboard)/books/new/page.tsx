'use client';

import { useRouter } from 'next/navigation';
import { BookForm } from '@/components/admin/BookForm';
import { bookService } from '@/services/bookService';
import { BookSchema } from '@/lib/validators';
import { toast } from 'sonner';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewBookPage() {
  const router = useRouter();

  const onSubmit = (values: BookSchema) => {
    const success = bookService.createBook(values);
    if (success) {
      toast.success('Book added successfully');
      router.push('/admin/books');
    } else {
      toast.error('Failed to add book');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link href="/admin/books" className="flex items-center text-sm text-muted-foreground hover:text-primary-900 mb-2 transition-colors">
            <ChevronLeft size={16} className="mr-1" /> Back to Books
          </Link>
          <h1 className="text-3xl font-bold font-serif">Add New Book</h1>
        </div>
      </div>

      <div className="bg-white rounded-2xl border p-8 shadow-sm">
        <BookForm onSubmit={onSubmit} />
      </div>
    </div>
  );
}
