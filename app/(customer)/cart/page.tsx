'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/lib/utils';
import { EmptyState } from '@/components/shared/EmptyState';
import { Separator } from '@/components/ui/separator';
import { DELIVERY_FEE } from '@/lib/constants';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, total, itemCount } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container py-20">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added any books to your cart yet. Browse our catalogue to find something interesting."
          actionLabel="Start Shopping"
          actionHref="/catalogue"
        />
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold font-serif mb-12">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Items */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.bookId} className="flex gap-6 p-4 rounded-xl border bg-white group transition-shadow hover:shadow-md">
                <Link href={`/book/${item.bookId}`} className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg border bg-stone-100">
                  <Image
                    src={item.coverImageUrl}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </Link>
                
                <div className="flex flex-1 flex-col justify-between py-1">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start">
                      <Link href={`/book/${item.bookId}`} className="hover:text-accent-700 transition-colors">
                        <h3 className="font-bold font-serif text-lg leading-tight">{item.title}</h3>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive h-8 w-8"
                        onClick={() => removeItem(item.bookId)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">by {item.author}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border rounded-lg h-9 px-1 bg-stone-50">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.bookId, item.quantity - 1)}
                      >
                        <Minus size={14} />
                      </Button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.bookId, item.quantity + 1)}
                      >
                        <Plus size={14} />
                      </Button>
                    </div>
                    <p className="font-bold text-primary-900">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button asChild variant="outline" className="w-full sm:w-auto">
            <Link href="/catalogue">Continue Shopping</Link>
          </Button>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-stone-50 rounded-2xl border p-8 space-y-6">
            <h2 className="text-xl font-bold font-serif">Order Summary</h2>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({itemCount()} items)</span>
                <span className="font-medium">{formatPrice(subtotal())}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="font-medium">{formatPrice(DELIVERY_FEE)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary-900">{formatPrice(total())}</span>
              </div>
            </div>

            <Button asChild size="lg" className="w-full bg-primary-900 hover:bg-primary-800 font-bold">
              <Link href="/checkout">
                Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            
            <div className="space-y-2 pt-4">
              <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold">
                Secure Checkout Powered by The Book Shelf
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
