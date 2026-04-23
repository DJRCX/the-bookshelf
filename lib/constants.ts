export const STORAGE_KEYS = {
  BOOKS: 'thebookshelf_books',
  CATEGORIES: 'thebookshelf_categories',
  CUSTOMERS: 'thebookshelf_customers',
  ORDERS: 'thebookshelf_orders',
  CART: 'thebookshelf_cart',
  AUTH: 'thebookshelf_auth',
  ADMIN_SESSION: 'thebookshelf_admin_session',
  INITIALIZED: 'thebookshelf_initialized',
} as const;

export const ADMIN_SESSION_COOKIE = 'thebookshelf_admin_session';

export const ORDER_STATUSES = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const DELIVERY_FEE = 100;
export const ITEMS_PER_PAGE = 12;

export const ERROR_MESSAGES = {
  GENERAL: 'Something went wrong. Please try again.',
  AUTH: 'Invalid credentials.',
  UNAUTHORIZED: 'You are not authorized to view this page.',
  VALIDATION: 'Please check the form for errors.',
  NOT_FOUND: 'The requested resource was not found.',
  STOCK: 'Requested quantity exceeds available stock.',
} as const;
