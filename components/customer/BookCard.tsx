'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Book } from '@/types';
import { formatPrice, cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cartStore';
import { motion } from 'framer-motion';

interface BookCardProps {
  book: Book;
  className?: string;
}

export const BookCard = ({ book, className }: BookCardProps) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(
      {
        bookId: book.id,
        title: book.title,
        author: book.author,
        price: book.price,
        coverImageUrl: book.coverImageUrl,
        stockQuantity: book.stockQuantity,
      },
      1
    );
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn('group relative bg-white border rounded-lg overflow-hidden transition-shadow hover:shadow-xl', className)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <Link href={`/book/${book.id}`} className="block h-full w-full">
          <Image
            src={book.coverImageUrl}
            alt={book.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          />
        </Link>
          
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {book.isFeatured && (
            <span className="bg-primary-900 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Featured
            </span>
          )}
          {book.stockQuantity === 0 ? (
            <span className="bg-destructive text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Out of Stock
            </span>
          ) : book.stockQuantity < 5 ? (
            <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Low Stock
            </span>
          ) : null}
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full h-10 w-10 bg-white hover:bg-stone-100 text-primary-900"
            onClick={handleAddToCart}
            disabled={book.stockQuantity === 0}
          >
            <ShoppingCart size={18} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full h-10 w-10 bg-white hover:bg-stone-100 text-primary-900"
            asChild
          >
            <Link href={`/book/${book.id}`}>
              <Eye size={18} />
            </Link>
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <div className="flex justify-between items-start">
          <Link href={`/book/${book.id}`} className="block">
            <h3 className="font-serif font-bold text-sm line-clamp-2 leading-tight group-hover:text-accent-700 transition-colors">
              {book.title}
            </h3>
          </Link>
          <button className="text-muted-foreground hover:text-red-500 transition-colors shrink-0 ml-2">
            <Heart size={16} />
          </button>
        </div>
        <p className="text-xs text-muted-foreground">{book.author}</p>
        <div className="pt-2 flex items-center justify-between">
          <span className="text-base font-bold text-primary-900">{formatPrice(book.price)}</span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
            {book.status === 'available' ? 'In Stock' : 'Unavailable'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
