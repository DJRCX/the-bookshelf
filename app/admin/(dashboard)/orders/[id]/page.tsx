'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Order, OrderStatus } from '@/types';
import { orderService } from '@/services/orderService';
import { OrderDetails } from '@/components/admin/OrderDetails';
import { toast } from 'sonner';

export default function AdminOrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const foundOrder = orderService.getOrderById(id);
    if (!foundOrder) {
      toast.error('Order not found');
      router.push('/admin/orders');
      return;
    }
    setOrder(foundOrder);
  }, [id, router]);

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

  if (!order) return null;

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

      <OrderDetails order={order} isSaving={isSaving} onUpdateStatus={handleUpdateStatus} />
    </div>
  );
}
