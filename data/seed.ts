import { Book, Category, Customer, Order } from '@/types';
import { storage } from '@/lib/localStorage';
import { STORAGE_KEYS, ORDER_STATUSES } from '@/lib/constants';
import { hashPassword } from '@/lib/utils';

const CATEGORIES: Category[] = [
  { id: 'cat_1', name: 'Fiction', createdAt: new Date().toISOString() },
  { id: 'cat_2', name: 'Non-Fiction', createdAt: new Date().toISOString() },
  { id: 'cat_3', name: 'Sci-Fi', createdAt: new Date().toISOString() },
  { id: 'cat_4', name: 'Mystery', createdAt: new Date().toISOString() },
  { id: 'cat_5', name: 'Romance', createdAt: new Date().toISOString() },
  { id: 'cat_6', name: 'Biography', createdAt: new Date().toISOString() },
  { id: 'cat_7', name: 'Self-Help', createdAt: new Date().toISOString() },
  { id: 'cat_8', name: 'History', createdAt: new Date().toISOString() },
  { id: 'cat_9', name: 'Children', createdAt: new Date().toISOString() },
  { id: 'cat_10', name: 'Poetry', createdAt: new Date().toISOString() },
];

const BOOKS: Book[] = [
  {
    id: 'book_1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '9780743273565',
    categoryId: 'cat_1',
    price: 450,
    stockQuantity: 25,
    description:
      'A classic novel of the Jazz Age, exploring themes of wealth, class, and the American Dream.',
    coverImageUrl:
      'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1738790966i/4671.jpg',
    publisher: 'Scribner',
    publishedDate: '1925-04-10',
    status: 'available',
    isFeatured: true,
    isBestSeller: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'book_2',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    isbn: '9780553380163',
    categoryId: 'cat_2',
    price: 650,
    stockQuantity: 15,
    description:
      'A landmark work in scientific writing, exploring the origins and nature of the universe.',
    coverImageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=400',
    publisher: 'Bantam Books',
    publishedDate: '1988-04-01',
    status: 'available',
    isFeatured: true,
    isBestSeller: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  // Add more books here...
];

const CUSTOMERS: Customer[] = [
  {
    id: 'cust_1',
    fullName: 'John Doe',
    email: 'john@example.com',
    password: hashPassword('password123'),
    phone: '01711112222',
    address: '123 Dhaka Ave',
    city: 'Dhaka',
    postalCode: '1212',
    createdAt: new Date().toISOString(),
  },
];

const ORDERS: Order[] = [
  {
    id: 'ord_1',
    orderNumber: 'ORD-20240520-X87Y',
    customerId: 'cust_1',
    customerInfo: {
      fullName: 'John Doe',
      email: 'john@example.com',
      phone: '01711112222',
      address: '123 Dhaka Ave',
      city: 'Dhaka',
      postalCode: '1212',
    },
    items: [
      {
        bookId: 'book_1',
        title: 'The Great Gatsby',
        price: 450,
        quantity: 1,
        coverImageUrl: 'https://images.unsplash.com/photo-1543005127-b593fed44adf?q=80&w=400',
      }
    ],
    subtotal: 450,
    deliveryFee: 100,
    total: 550,
    status: ORDER_STATUSES.DELIVERED,
    paymentMethod: 'COD',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

export const initializeData = () => {
  if (storage.get(STORAGE_KEYS.INITIALIZED, false)) return;

  storage.set(STORAGE_KEYS.CATEGORIES, CATEGORIES);
  storage.set(STORAGE_KEYS.BOOKS, BOOKS);
  storage.set(STORAGE_KEYS.CUSTOMERS, CUSTOMERS);
  storage.set(STORAGE_KEYS.ORDERS, ORDERS);
  storage.set(STORAGE_KEYS.INITIALIZED, true);
  
  console.log('Sample data initialized in localStorage');
};
