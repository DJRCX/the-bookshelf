'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { bookService } from '@/services/bookService';
import { categoryService } from '@/services/categoryService';
import { Book, Category } from '@/types';
import { formatPrice, cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { BookGrid } from '@/components/customer/BookGrid';
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  Truck, 
  RefreshCcw, 
  ShieldCheck,
  Plus,
  Minus
} from 'lucide-react';
import { toast } from 'sonner';

export default function BookDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [book, setBook] = useState<Book | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [relatedBooks, setRelatedBooks] = useState<Book[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const foundBook = bookService.getBookById(id as string);
    if (!foundBook) {
      setIsLoading(false);
      return;
    }

    setBook(foundBook);
    setCategory(categoryService.getCategoryById(foundBook.categoryId) || null);
    
    // Get related books (same category)
    const related = bookService.getAllBooks()
      .filter(b => b.categoryId === foundBook.categoryId && b.id !== foundBook.id)
      .slice(0, 5);
    setRelatedBooks(related);
    
    setIsLoading(false);
  }, [id]);

  const handleAddToCart = () => {
    if (!book) return;
    addItem({
      bookId: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      coverImageUrl: book.coverImageUrl,
      stockQuantity: book.stockQuantity,
    }, quantity);
    toast.success(`${book.title} added to cart`);
  };

  if (isLoading) return <div className="container py-20 text-center">Loading book details...</div>;
  if (!book) return <div className="container py-20 text-center">Book not found.</div>;

  return (
    <div className="container py-8 space-y-12">
      <Breadcrumb 
        items={[
          { label: 'Catalogue', href: '/catalogue' },
          { label: category?.name || 'Category', href: `/catalogue?category=${book.categoryId}` },
          { label: book.title }
        ]} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: Image */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border bg-stone-100 shadow-xl">
            <Image 
              src={book.coverImageUrl} 
              alt={book.title} 
              fill 
              className="object-cover" 
              priority
            />
          </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-widest text-accent-700">
                {category?.name}
              </span>
              <div className="flex space-x-2">
                <Button variant="ghost" size="icon" className="rounded-full"><Heart size={20} /></Button>
                <Button variant="ghost" size="icon" className="rounded-full"><Share2 size={20} /></Button>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-serif leading-tight">{book.title}</h1>
            <p className="text-lg text-muted-foreground italic">by {book.author}</p>
            <p className="text-3xl font-bold text-primary-900">{formatPrice(book.price)}</p>
          </div>

          <div className="space-y-6">
            <p className="text-stone-600 leading-relaxed text-lg">
              {book.description}
            </p>

            <div className="grid grid-cols-2 gap-6 p-6 rounded-2xl bg-stone-50 border border-stone-100">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Publisher</p>
                <p className="font-medium">{book.publisher}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Published Date</p>
                <p className="font-medium">{book.publishedDate}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">ISBN</p>
                <p className="font-medium">{book.isbn}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Stock Status</p>
                <p className={cn(
                  "font-bold",
                  book.stockQuantity > 0 ? "text-green-600" : "text-destructive"
                )}>
                  {book.stockQuantity > 0 ? `${book.stockQuantity} in stock` : 'Out of Stock'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center border rounded-lg h-12 px-2 bg-white">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </Button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setQuantity(Math.min(book.stockQuantity, quantity + 1))}
                  disabled={quantity >= book.stockQuantity}
                >
                  <Plus size={16} />
                </Button>
              </div>
              <Button 
                className="flex-1 h-12 bg-primary-900 hover:bg-primary-800 text-lg font-bold"
                onClick={handleAddToCart}
                disabled={book.stockQuantity === 0}
              >
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
            </div>
          </div>

          {/* Service Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t">
            <div className="flex items-center space-x-3 text-sm">
              <Truck size={20} className="text-accent-700" />
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <RefreshCcw size={20} className="text-accent-700" />
              <span>7-Day Return</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <ShieldCheck size={20} className="text-accent-700" />
              <span>Authentic Book</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="pt-20 border-t">
          <h2 className="text-3xl font-bold font-serif mb-8">You Might Also Like</h2>
          <BookGrid books={relatedBooks} />
        </section>
      )}
    </div>
  );
}
