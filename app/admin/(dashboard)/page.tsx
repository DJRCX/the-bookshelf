'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StatCard } from '@/components/admin/StatCard';
import { OrderTable } from '@/components/admin/OrderTable';
import { RevenueChart } from '@/components/admin/RevenueChart';
import { orderService } from '@/services/orderService';
import { bookService } from '@/services/bookService';
import { customerService } from '@/services/customerService';
import { OrderStatus } from '@/types';
import { 
  ShoppingBag, 
  Users, 
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const router = useRouter();
  const [allOrders, setAllOrders] = useState(() => orderService.getAllOrders());
  const allBooks = useMemo(() => bookService.getAllBooks(), []);
  const allCustomers = useMemo(() => customerService.getAllCustomers(), []);
  const orders = useMemo(() => allOrders.slice(0, 5), [allOrders]);
  const stats = useMemo(
    () => ({
      totalRevenue: allOrders.reduce((acc, curr) => acc + curr.total, 0),
      totalOrders: allOrders.length,
      totalCustomers: allCustomers.length,
      totalBooks: allBooks.length,
      lowStock: allBooks.filter((b) => b.stockQuantity < 5).length,
    }),
    [allBooks, allCustomers, allOrders]
  );

  const handleUpdateStatus = (id: string, status: OrderStatus) => {
    const updated = orderService.updateOrderStatus(id, status);
    if (!updated) {
      toast.error('Failed to update order status');
      return;
    }
    setAllOrders(orderService.getAllOrders());
    toast.success('Order status updated');
  };

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={formatPrice(stats.totalRevenue)}
          icon={TrendingUp}
          trend={{ value: 12, isUp: true }}
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          icon={ShoppingBag}
        />
        <StatCard
          title="Total Customers"
          value={stats.totalCustomers}
          icon={Users}
        />
        <StatCard
          title="Low Stock Books"
          value={stats.lowStock}
          icon={AlertTriangle}
          className={stats.lowStock > 0 ? 'border-amber-200' : ''}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif">Recent Orders</h2>
          </div>
          <OrderTable 
            orders={orders} 
            onUpdateStatus={handleUpdateStatus}
            onViewDetails={(id) => router.push(`/admin/orders/${id}`)}
          />
        </div>

        {/* Quick Inventory Check */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-serif">Inventory Status</h2>
          <div className="bg-white rounded-xl border p-6 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Total Books</span>
              <span className="font-bold">{stats.totalBooks}</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Stock Health</span>
                <span className="font-bold text-green-600">Good</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-green-500 h-full rounded-full" 
                   style={{ width: `${stats.totalBooks > 0 ? ((stats.totalBooks - stats.lowStock) / stats.totalBooks) * 100 : 0}%` }}
                 />
               </div>
             </div>
          </div>
        </div>
      </div>

      <RevenueChart orders={allOrders} />
    </div>
  );
}
