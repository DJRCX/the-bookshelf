'use client';

import * as z from 'zod';

export const bookSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  author: z.string().min(1, 'Author is required').max(100),
  isbn: z.string().min(10, 'ISBN must be at least 10 characters').max(13),
  categoryId: z.string().min(1, 'Category is required'),
  price: z.number().min(1, 'Price must be greater than 0'),
  stockQuantity: z.number().min(0, 'Stock cannot be negative'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(2000),
  coverImageUrl: z.string().url('Must be a valid URL'),
  publisher: z.string().min(1, 'Publisher is required'),
  publishedDate: z.string().min(1, 'Published date is required'),
  status: z.enum(['available', 'low-stock', 'out-of-stock', 'hidden']),
  isFeatured: z.boolean(),
  isBestSeller: z.boolean(),
});

export type BookSchema = z.infer<typeof bookSchema>;

export const registrationSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  phone: z.string().min(11, 'Invalid phone number'),
  address: z.string().min(5, 'Address is too short'),
  city: z.string().min(2, 'City is required'),
  postalCode: z.string().min(4, 'Invalid postal code'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type RegistrationSchema = z.infer<typeof registrationSchema>;

export const checkoutSchema = z.object({
  customerInfo: z.object({
    fullName: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(11, 'Invalid phone number'),
    address: z.string().min(5, 'Address is required'),
    city: z.string().min(2, 'City is required'),
    postalCode: z.string().min(4, 'Invalid postal code'),
  }),
  paymentMethod: z.enum(['COD', 'Card']),
});

export type CheckoutSchema = z.infer<typeof checkoutSchema>;

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const adminLoginSchema = z.object({
  email: z.string().min(1, 'Username is required'), // Using email field as username for reuse
  password: z.string().min(1, 'Password is required'),
});

export type AdminLoginSchema = z.infer<typeof adminLoginSchema>;
