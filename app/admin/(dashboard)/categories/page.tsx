'use client';

import { useEffect, useState } from 'react';
import { Category } from '@/types';
import { categoryService } from '@/services/categoryService';
import { CategoryForm } from '@/components/admin/CategoryForm';
import { toast } from 'sonner';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  const loadCategories = () => {
    setCategories(categoryService.getAllCategories());
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-3xl font-semibold">Categories</h1>
        <p className="text-sm text-muted-foreground">Add, edit, and manage your store categories.</p>
      </div>

      <CategoryForm
        categories={categories}
        getBookCount={categoryService.getCategoryBookCount}
        onCreate={(name) => {
          categoryService.createCategory(name);
          toast.success('Category created');
          loadCategories();
        }}
        onUpdate={(id, name) => {
          categoryService.updateCategory(id, { name });
          toast.success('Category updated');
          loadCategories();
        }}
        onDelete={(id) => {
          const result = categoryService.deleteCategory(id);
          if (!result.success) {
            toast.error(result.message ?? 'Unable to delete category');
            return;
          }
          toast.success('Category deleted');
          loadCategories();
        }}
      />
    </div>
  );
}
