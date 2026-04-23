'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { BookGrid } from '@/components/customer/BookGrid';
import { FilterSidebar } from '@/components/customer/FilterSidebar';
import { SearchBar } from '@/components/customer/SearchBar';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { Pagination } from '@/components/shared/Pagination';
import { bookService } from '@/services/bookService';
import { Book } from '@/types';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

function CatalogueContent() {
  const searchParams = useSearchParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filters from URL
  const query = searchParams.get('search') || '';
  const categoryIds = searchParams.get('category')?.split(',') || [];
  const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
  const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
  const inStock = searchParams.get('inStock') === 'true';
  const featured = searchParams.get('featured') === 'true';
  const bestseller = searchParams.get('bestseller') === 'true';
  const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : 1;
  const limit = 15;

  useEffect(() => {
    setIsLoading(true);
    // Simulate slight delay for UX
    const timer = setTimeout(() => {
      const allBooks = bookService.getAllBooks();
      
      // Apply filters manually since it's client-side
      let filtered = allBooks.filter(book => {
        const matchesSearch = !query || 
          book.title.toLowerCase().includes(query.toLowerCase()) || 
          book.author.toLowerCase().includes(query.toLowerCase()) ||
          book.isbn.includes(query);
        
        const matchesCategory = categoryIds.length === 0 || categoryIds.includes(book.categoryId);
        const matchesPrice = (!minPrice || book.price >= minPrice) && (!maxPrice || book.price <= maxPrice);
        const matchesStock = !inStock || book.stockQuantity > 0;
        const matchesFeatured = !featured || book.isFeatured;
        const matchesBestseller = !bestseller || book.isBestSeller;

        return matchesSearch && matchesCategory && matchesPrice && matchesStock && matchesFeatured && matchesBestseller;
      });

      setBooks(filtered);
      setIsLoading(false);
    }, 200);
    return () => clearTimeout(timer);
  }, [query, searchParams, minPrice, maxPrice, inStock, featured, bestseller]);

  const totalPages = Math.ceil(books.length / limit);
  const paginatedBooks = books.slice((page - 1) * limit, page * limit);

  return (
    <div className="container py-8">
      <Breadcrumb items={[{ label: 'Catalogue' }]} />
      
      <div className="flex flex-col md:flex-row gap-8 mt-4">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0">
          <FilterSidebar className="sticky top-24" />
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <SearchBar />
            
            <div className="flex items-center space-x-2 self-end sm:self-auto">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="md:hidden">
                    <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                  <FilterSidebar />
                </SheetContent>
              </Sheet>

              <div className="flex items-center border rounded-md p-1 bg-stone-50">
                <Button 
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setViewMode('grid')}
                >
                  <LayoutGrid size={16} />
                </Button>
                <Button 
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setViewMode('list')}
                >
                  <List size={16} />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-primary-900">{books.length}</span> books
            </p>
          </div>

          <BookGrid books={paginatedBooks} isLoading={isLoading} />
          
          <Pagination 
            currentPage={page} 
            totalPages={totalPages} 
            onPageChange={(p) => {
              const params = new URLSearchParams(searchParams.toString());
              params.set('page', p.toString());
              window.history.pushState(null, '', `?${params.toString()}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
          />
        </div>
      </div>
    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={<div className="container py-20 text-center">Loading catalogue...</div>}>
      <CatalogueContent />
    </Suspense>
  );
}
