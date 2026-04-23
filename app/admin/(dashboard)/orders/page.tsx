'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { orderService } from '@/services/orderService';
import { Order, OrderStatus } from '@/types';
import { OrderTable } from '@/components/admin/OrderTable';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    setOrders(orderService.getAllOrders());
  };

  const filteredOrders = orders.filter(o => 
    o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.customerInfo.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.customerInfo.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdateStatus = (id: string, status: OrderStatus) => {
    orderService.updateOrderStatus(id, status);
    loadOrders();
    toast.success('Order status updated');
  };

  return (
    <div className="space-y-8">
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search orders..." 
          className="pl-10" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <OrderTable 
        orders={filteredOrders} 
        onUpdateStatus={handleUpdateStatus}
        onViewDetails={(id) => router.push(`/admin/orders/${id}`)}
      />
    </div>
  );
}
