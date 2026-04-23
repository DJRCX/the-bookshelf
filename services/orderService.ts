import { Order, OrderStatus } from '@/types';
import { storage } from '@/lib/localStorage';
import { STORAGE_KEYS, ORDER_STATUSES } from '@/lib/constants';
import { nanoid } from 'nanoid';
import { generateOrderNumber } from '@/lib/utils';
import { bookService } from './bookService';

export const orderService = {
  getAllOrders: (): Order[] => {
    return storage.get<Order[]>(STORAGE_KEYS.ORDERS, []);
  },

  getOrderById: (id: string): Order | undefined => {
    return orderService.getAllOrders().find((o) => o.id === id);
  },

  getOrdersByCustomer: (customerId: string): Order[] => {
    return orderService.getAllOrders().filter((o) => o.customerId === customerId);
  },

  createOrder: (data: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt' | 'status'>): Order => {
    const orders = orderService.getAllOrders();
    
    // Deduct stock
    data.items.forEach((item) => {
      const book = bookService.getBookById(item.bookId);
      if (book) {
        bookService.updateBook(book.id, {
          stockQuantity: Math.max(0, book.stockQuantity - item.quantity),
          status: book.stockQuantity - item.quantity <= 0 ? 'out-of-stock' : book.status
        });
      }
    });

    const newOrder: Order = {
      ...data,
      id: nanoid(),
      orderNumber: generateOrderNumber(),
      status: ORDER_STATUSES.PENDING as OrderStatus,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    storage.set(STORAGE_KEYS.ORDERS, [newOrder, ...orders]);
    return newOrder;
  },

  updateOrderStatus: (id: string, status: OrderStatus): Order | undefined => {
    const orders = orderService.getAllOrders();
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return undefined;

    const updatedOrder: Order = {
      ...orders[index],
      status,
      updatedAt: new Date().toISOString(),
    };
    orders[index] = updatedOrder;
    storage.set(STORAGE_KEYS.ORDERS, orders);
    return updatedOrder;
  },
};
