import { Book } from '@/types';
import { BookCard } from './BookCard';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface BookGridProps {
  books: Book[];
  isLoading?: boolean;
  className?: string;
  limit?: number;
}

export const BookGrid = ({ books, isLoading, className, limit }: BookGridProps) => {
  const displayBooks = limit ? books.slice(0, limit) : books;

  if (isLoading) {
    return (
      <div className={cn('grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6', className)}>
        {Array.from({ length: limit || 8 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-[3/4] w-full rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-5 w-1/3 mt-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-muted-foreground">No books found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className={cn('grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6', className)}>
      {displayBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
};
