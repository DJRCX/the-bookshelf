'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Order, OrderStatus } from '@/types';
import { orderService } from '@/services/orderService';
import { OrderDetails } from '@/components/admin/OrderDetails';
import { toast } from 'sonner';

export default function AdminOrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(() => {
    if (!id) return null;
    return orderService.getOrderById(id) || null;
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleUpdateStatus = (status: OrderStatus) => {
    if (!order) return;
    setIsSaving(true);
    const updated = orderService.updateOrderStatus(order.id, status);
    if (!updated) {
      toast.error('Failed to update order status');
      setIsSaving(false);
      return;
    }
    setOrder(updated);
    setIsSaving(false);
    toast.success('Order status updated');
  };

  if (!order) {
    return (
      <div className="space-y-4 p-2">
        <p className="text-sm text-muted-foreground">Order not found.</p>
        <Link href="/admin/orders" className="inline-flex items-center text-sm text-primary-900 hover:underline">
          <ChevronLeft size={16} className="mr-1" />
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Link
          href="/admin/orders"
          className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary-900"
        >
          <ChevronLeft size={16} className="mr-1" />
          Back to Orders
        </Link>
        <h1 className="font-serif text-3xl font-semibold">Order Details</h1>
      </div>

      <OrderDetails key={`${order.id}-${order.updatedAt}`} order={order} isSaving={isSaving} onUpdateStatus={handleUpdateStatus} />
    </div>
  );
}
