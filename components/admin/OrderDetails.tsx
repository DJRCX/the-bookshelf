'use client';

import { useEffect, useState } from 'react';
import { Order, OrderStatus } from '@/types';
import { ORDER_STATUSES } from '@/lib/constants';
import { formatDate, formatPrice } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const statusClasses: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-700 hover:bg-amber-100',
  processing: 'bg-blue-100 text-blue-700 hover:bg-blue-100',
  shipped: 'bg-purple-100 text-purple-700 hover:bg-purple-100',
  delivered: 'bg-green-100 text-green-700 hover:bg-green-100',
  cancelled: 'bg-red-100 text-red-700 hover:bg-red-100',
};

interface OrderDetailsProps {
  order: Order;
  isSaving?: boolean;
  onUpdateStatus: (status: OrderStatus) => void;
}

export const OrderDetails = ({ order, isSaving, onUpdateStatus }: OrderDetailsProps) => {
  const [status, setStatus] = useState<OrderStatus>(order.status);

  useEffect(() => {
    setStatus(order.status);
  }, [order.status]);

  const statusChanged = status !== order.status;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
      <section className="space-y-6 rounded-xl border bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Order Number</p>
            <h2 className="font-serif text-2xl font-semibold">{order.orderNumber}</h2>
          </div>
          <Badge variant="secondary" className={statusClasses[order.status]}>
            {order.status}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h3 className="font-semibold">Customer Details</h3>
            <div className="space-y-1 text-sm">
              <p>{order.customerInfo.fullName}</p>
              <p className="text-muted-foreground">{order.customerInfo.email}</p>
              <p className="text-muted-foreground">{order.customerInfo.phone}</p>
              <p className="text-muted-foreground">
                {order.customerInfo.address}, {order.customerInfo.city} {order.customerInfo.postalCode}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold">Order Meta</h3>
            <div className="space-y-1 text-sm">
              <p>Placed: {formatDate(order.createdAt)}</p>
              <p>Updated: {formatDate(order.updatedAt)}</p>
              <p>Payment Method: {order.paymentMethod}</p>
              <p>Items: {order.items.length}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Items</h3>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div
                key={`${item.bookId}-${item.title}`}
                className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-lg bg-stone-50 p-3"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Qty: {item.quantity} x {formatPrice(item.price)}
                  </p>
                </div>
                <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="h-fit space-y-4 rounded-xl border bg-white p-5">
        <h3 className="font-semibold">Status Update</h3>
        <Select value={status} onValueChange={(value) => setStatus(value as OrderStatus)}>
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ORDER_STATUSES.PENDING}>Pending</SelectItem>
            <SelectItem value={ORDER_STATUSES.PROCESSING}>Processing</SelectItem>
            <SelectItem value={ORDER_STATUSES.SHIPPED}>Shipped</SelectItem>
            <SelectItem value={ORDER_STATUSES.DELIVERED}>Delivered</SelectItem>
            <SelectItem value={ORDER_STATUSES.CANCELLED}>Cancelled</SelectItem>
          </SelectContent>
        </Select>

        <Button
          className="w-full bg-primary-900 hover:bg-primary-800"
          disabled={!statusChanged || isSaving}
          onClick={() => onUpdateStatus(status)}
        >
          {isSaving ? 'Saving...' : 'Save Status'}
        </Button>

        <div className="space-y-2 border-t pt-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Delivery</span>
            <span>{formatPrice(order.deliveryFee)}</span>
          </div>
          <div className="flex items-center justify-between border-t pt-2 font-semibold">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
};
