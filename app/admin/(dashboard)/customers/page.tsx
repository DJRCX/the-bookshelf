'use client';

import { useEffect, useMemo, useState } from 'react';
import { Customer, Order } from '@/types';
import { customerService } from '@/services/customerService';
import { orderService } from '@/services/orderService';
import { formatDate, formatPrice } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Eye, Search } from 'lucide-react';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [query, setQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    setCustomers(customerService.getAllCustomers());
    setOrders(orderService.getAllOrders());
  }, []);

  const filteredCustomers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return customers;
    return customers.filter((customer) => {
      return (
        customer.fullName.toLowerCase().includes(normalizedQuery) ||
        customer.email.toLowerCase().includes(normalizedQuery) ||
        customer.phone.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [customers, query]);

  const getCustomerOrders = (customer: Customer) => {
    return orders.filter((order) => {
      return order.customerId === customer.id || order.customerInfo.email === customer.email;
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">Customers</h1>
        <p className="text-sm text-muted-foreground">View customer records and purchase history.</p>
      </div>

      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, email, or phone..."
          className="pl-9"
        />
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-stone-50/70">
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead>Total Orders</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-muted-foreground">
                  No customers found.
                </TableCell>
              </TableRow>
            ) : (
              filteredCustomers.map((customer) => {
                const customerOrders = getCustomerOrders(customer);

                return (
                  <TableRow key={customer.id}>
                    <TableCell className="font-medium">{customer.fullName}</TableCell>
                    <TableCell>{customer.email}</TableCell>
                    <TableCell>{customer.phone}</TableCell>
                    <TableCell>{formatDate(customer.createdAt)}</TableCell>
                    <TableCell>{customerOrders.length}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedCustomer(customer)}>
                        <Eye size={16} />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={Boolean(selectedCustomer)} onOpenChange={() => setSelectedCustomer(null)}>
        <DialogContent className="max-w-2xl">
          {selectedCustomer ? (
            <>
              <DialogHeader>
                <DialogTitle>{selectedCustomer.fullName}</DialogTitle>
                <DialogDescription>{selectedCustomer.email}</DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p>{selectedCustomer.phone}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Registered</p>
                  <p>{formatDate(selectedCustomer.createdAt)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Address</p>
                  <p>{selectedCustomer.address || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">City / Postal Code</p>
                  <p>
                    {selectedCustomer.city || 'N/A'} {selectedCustomer.postalCode || ''}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">Order History</h3>
                <div className="max-h-64 space-y-2 overflow-auto rounded-lg border bg-stone-50 p-3">
                  {getCustomerOrders(selectedCustomer).length === 0 ? (
                    <p className="text-sm text-muted-foreground">No orders found for this customer.</p>
                  ) : (
                    getCustomerOrders(selectedCustomer).map((order) => (
                      <div key={order.id} className="rounded-md bg-white p-3 text-sm">
                        <div className="flex items-center justify-between">
                          <p className="font-medium">{order.orderNumber}</p>
                          <p className="font-semibold">{formatPrice(order.total)}</p>
                        </div>
                        <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
