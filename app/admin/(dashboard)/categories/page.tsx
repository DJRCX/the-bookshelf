'use client';

import { useState } from 'react';
import { Category } from '@/types';
import { categoryService } from '@/services/categoryService';
import { CategoryForm } from '@/components/admin/CategoryForm';
import { toast } from 'sonner';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(() => categoryService.getAllCategories());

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
          const created = categoryService.createCategory(name);
          toast.success('Category created');
          setCategories((prev) => [created, ...prev]);
        }}
        onUpdate={(id, name) => {
          categoryService.updateCategory(id, { name });
          toast.success('Category updated');
          setCategories((prev) => prev.map((category) => (category.id === id ? { ...category, name } : category)));
        }}
        onDelete={(id) => {
          const result = categoryService.deleteCategory(id);
          if (!result.success) {
            toast.error(result.message ?? 'Unable to delete category');
            return;
          }
          toast.success('Category deleted');
          setCategories((prev) => prev.filter((category) => category.id !== id));
        }}
      />
    </div>
  );
}
