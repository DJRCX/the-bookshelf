'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { orderService } from '@/services/orderService';
import { Order } from '@/types';
import { CheckCircle2, Package, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { formatPrice, formatDate } from '@/lib/utils';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const foundOrder = orderService.getOrderById(id);
      setOrder(foundOrder || null);
    }
    setIsLoading(false);
  }, [id]);

  if (isLoading) return <div className="py-20"><LoadingSpinner size={40} /></div>;
  if (!order) return <div className="container py-20 text-center">Order not found.</div>;

  return (
    <div className="container py-16 max-w-3xl">
      <div className="text-center space-y-4 mb-12">
        <div className="flex justify-center">
          <CheckCircle2 size={64} className="text-green-500" />
        </div>
        <h1 className="text-4xl font-bold font-serif">Thank you for your order!</h1>
        <p className="text-muted-foreground">
          Your order <span className="font-bold text-primary-900">#{order.orderNumber}</span> has been placed successfully. 
          We'll send you an email confirmation shortly.
        </p>
      </div>

      <div className="bg-white rounded-2xl border overflow-hidden shadow-sm">
        <div className="p-8 border-b bg-stone-50">
          <h2 className="font-bold font-serif text-lg">Order Details</h2>
        </div>
        
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <div className="flex items-center text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <Calendar size={14} className="mr-2" /> Order Date
              </div>
              <p className="font-medium">{formatDate(order.createdAt)}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <MapPin size={14} className="mr-2" /> Shipping To
              </div>
              <p className="font-medium">{order.customerInfo.fullName}</p>
              <p className="text-sm text-muted-foreground leading-tight">
                {order.customerInfo.address}, {order.customerInfo.city} {order.customerInfo.postalCode}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center text-xs font-bold text-muted-foreground uppercase tracking-widest">
              <Package size={14} className="mr-2" /> Items Ordered
            </div>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.bookId} className="flex justify-between items-center text-sm">
                  <span className="flex-1 line-clamp-1">{item.title} <span className="text-muted-foreground ml-2">x{item.quantity}</span></span>
                  <span className="font-bold ml-4">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="pt-4 border-t flex justify-between font-bold text-lg">
                <span>Total Amount Paid (COD)</span>
                <span className="text-primary-900">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button asChild variant="outline" size="lg">
          <Link href="/catalogue">Continue Shopping</Link>
        </Button>
        <Button asChild size="lg" className="bg-primary-900 hover:bg-primary-800">
          <Link href="/">Back to Home <ArrowRight size={18} className="ml-2" /></Link>
        </Button>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="container py-20 text-center">Loading order...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
