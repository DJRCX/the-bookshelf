'use client';

import { Order, OrderStatus } from '@/types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { ORDER_STATUSES } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface OrderTableProps {
  orders: Order[];
  onUpdateStatus: (id: string, status: OrderStatus) => void;
  onViewDetails: (id: string) => void;
}

const statusColors: Record<string, string> = {
  [ORDER_STATUSES.PENDING]: 'bg-amber-100 text-amber-700 hover:bg-amber-100',
  [ORDER_STATUSES.PROCESSING]: 'bg-blue-100 text-blue-700 hover:bg-blue-100',
  [ORDER_STATUSES.SHIPPED]: 'bg-purple-100 text-purple-700 hover:bg-purple-100',
  [ORDER_STATUSES.DELIVERED]: 'bg-green-100 text-green-700 hover:bg-green-100',
  [ORDER_STATUSES.CANCELLED]: 'bg-red-100 text-red-700 hover:bg-red-100',
};

export const OrderTable = ({ orders, onUpdateStatus, onViewDetails }: OrderTableProps) => {
  return (
    <div className="rounded-md border bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-stone-50/50">
            <TableHead className="font-bold">Order #</TableHead>
            <TableHead className="font-bold">Customer</TableHead>
            <TableHead className="font-bold">Date</TableHead>
            <TableHead className="font-bold">Total</TableHead>
            <TableHead className="font-bold">Status</TableHead>
            <TableHead className="font-bold text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                No orders found.
              </TableCell>
            </TableRow>
          ) : (
            orders.map((order) => (
              <TableRow key={order.id} className="hover:bg-stone-50/50">
                <TableCell className="font-medium">{order.orderNumber}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{order.customerInfo.fullName}</span>
                    <span className="text-xs text-muted-foreground">{order.customerInfo.email}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{formatDate(order.createdAt)}</TableCell>
                <TableCell className="font-bold">{formatPrice(order.total)}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={cn('capitalize border-none', statusColors[order.status])}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end items-center space-x-1">
                    <Button variant="ghost" size="icon" onClick={() => onViewDetails(order.id)}>
                      <Eye size={16} />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onUpdateStatus(order.id, ORDER_STATUSES.PROCESSING)}>
                          Mark Processing
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onUpdateStatus(order.id, ORDER_STATUSES.SHIPPED)}>
                          Mark Shipped
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onUpdateStatus(order.id, ORDER_STATUSES.DELIVERED)}>
                          Mark Delivered
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onUpdateStatus(order.id, ORDER_STATUSES.CANCELLED)} className="text-destructive">
                          Cancel Order
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
