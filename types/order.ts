export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  bookId: string;
  title: string;
  price: number;
  quantity: number;
  coverImageUrl: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string; // Optional for guest checkout
  customerInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'COD' | 'Card';
  createdAt: string;
  updatedAt: string;
}
