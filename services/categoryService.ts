import { Category } from '@/types';
import { storage } from '@/lib/localStorage';
import { STORAGE_KEYS } from '@/lib/constants';
import { nanoid } from 'nanoid';
import { bookService } from './bookService';

export const categoryService = {
  getAllCategories: (): Category[] => {
    return storage.get<Category[]>(STORAGE_KEYS.CATEGORIES, []);
  },

  getCategoryById: (id: string): Category | undefined => {
    return categoryService.getAllCategories().find((c) => c.id === id);
  },

  createCategory: (name: string, description?: string): Category => {
    const categories = categoryService.getAllCategories();
    const newCategory: Category = {
      id: nanoid(),
      name,
      description,
      createdAt: new Date().toISOString(),
    };
    storage.set(STORAGE_KEYS.CATEGORIES, [...categories, newCategory]);
    return newCategory;
  },

  updateCategory: (id: string, data: Partial<Category>): Category | undefined => {
    const categories = categoryService.getAllCategories();
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) return undefined;

    const updatedCategory = { ...categories[index], ...data };
    categories[index] = updatedCategory;
    storage.set(STORAGE_KEYS.CATEGORIES, categories);
    return updatedCategory;
  },

  getCategoryBookCount: (categoryId: string): number => {
    return bookService.getAllBooks().filter((b) => b.categoryId === categoryId).length;
  },

  deleteCategory: (id: string): { success: boolean; message?: string } => {
    const count = categoryService.getCategoryBookCount(id);
    if (count > 0) {
      return {
        success: false,
        message: `Cannot delete category: ${count} books are assigned to it.`,
      };
    }

    const categories = categoryService.getAllCategories();
    const filtered = categories.filter((c) => c.id !== id);
    storage.set(STORAGE_KEYS.CATEGORIES, filtered);
    return { success: true };
  },
};
