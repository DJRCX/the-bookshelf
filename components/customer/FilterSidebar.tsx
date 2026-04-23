'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Category } from '@/types';
import { categoryService } from '@/services/categoryService';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { X } from 'lucide-react';

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
}

export const FilterSidebar = ({ onClose, className }: FilterSidebarProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  
  // State for filters
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get('category')?.split(',') || []
  );
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [inStockOnly, setInStockOnly] = useState(searchParams.get('inStock') === 'true');

  useEffect(() => {
    setCategories(categoryService.getAllCategories());
  }, []);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId) 
        : [...prev, categoryId]
    );
  };

  const handleApply = () => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (selectedCategories.length > 0) {
      params.set('category', selectedCategories.join(','));
    } else {
      params.delete('category');
    }
    
    if (minPrice) params.set('minPrice', minPrice); else params.delete('minPrice');
    if (maxPrice) params.set('maxPrice', maxPrice); else params.delete('maxPrice');
    if (inStockOnly) params.set('inStock', 'true'); else params.delete('inStock');
    
    params.set('page', '1'); // Reset to page 1 on filter
    
    router.push(`/catalogue?${params.toString()}`);
    if (onClose) onClose();
  };

  const handleClear = () => {
    setSelectedCategories([]);
    setMinPrice('');
    setMaxPrice('');
    setInStockOnly(false);
    router.push('/catalogue');
    if (onClose) onClose();
  };

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold font-serif">Filters</h2>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X size={20} />
          </Button>
        )}
      </div>

      <div className="space-y-8">
        {/* Categories */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider">Category</h3>
          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox 
                  id={`cat-${category.id}`} 
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={() => handleCategoryChange(category.id)}
                />
                <Label 
                  htmlFor={`cat-${category.id}`}
                  className="text-sm font-medium leading-none cursor-pointer"
                >
                  {category.name}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Range */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider">Price Range</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="min-price" className="text-xs">Min</Label>
              <Input 
                id="min-price" 
                type="number" 
                placeholder="0" 
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-price" className="text-xs">Max</Label>
              <Input 
                id="max-price" 
                type="number" 
                placeholder="1000+" 
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Stock Status */}
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="in-stock" 
            checked={inStockOnly}
            onCheckedChange={(checked) => setInStockOnly(checked as boolean)}
          />
          <Label 
            htmlFor="in-stock"
            className="text-sm font-medium leading-none cursor-pointer"
          >
            In Stock Only
          </Label>
        </div>

        <div className="pt-6 space-y-3">
          <Button className="w-full bg-primary-900 hover:bg-primary-800" onClick={handleApply}>
            Apply Filters
          </Button>
          <Button variant="outline" className="w-full" onClick={handleClear}>
            Clear All
          </Button>
        </div>
      </div>
    </div>
  );
};
