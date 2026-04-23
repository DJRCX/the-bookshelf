export type BookStatus = 'available' | 'low-stock' | 'out-of-stock' | 'hidden';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  categoryId: string;
  price: number;
  stockQuantity: number;
  description: string;
  coverImageUrl: string;
  publisher: string;
  publishedDate: string;
  status: BookStatus;
  isFeatured: boolean;
  isBestSeller: boolean;
  createdAt: string;
  updatedAt: string;
}
