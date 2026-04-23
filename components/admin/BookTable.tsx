'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Book } from '@/types';
import { categoryService } from '@/services/categoryService';
import { formatDate, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { ConfirmModal } from '@/components/shared/ConfirmModal';
import { Pagination } from '@/components/shared/Pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ExternalLink, Edit2, Search, Trash2 } from 'lucide-react';

const PAGE_SIZE = 10;

type SortOption =
  | 'newest'
  | 'title-asc'
  | 'title-desc'
  | 'price-low'
  | 'price-high'
  | 'stock-low'
  | 'stock-high';

interface BookTableProps {
  books: Book[];
  onDeleteOne: (id: string) => void;
  onDeleteMany: (ids: string[]) => void;
}

export const BookTable = ({ books, onDeleteOne, onDeleteMany }: BookTableProps) => {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bookToDelete, setBookToDelete] = useState<string | null>(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);

  const categoryMap = useMemo(() => {
    return new Map(categoryService.getAllCategories().map((category) => [category.id, category.name]));
  }, [books]);

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = books.filter((book) => {
      if (!normalizedQuery) return true;
      return (
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery) ||
        book.isbn.toLowerCase().includes(normalizedQuery)
      );
    });

    return filtered.sort((a, b) => {
      switch (sort) {
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'stock-low':
          return a.stockQuantity - b.stockQuantity;
        case 'stock-high':
          return b.stockQuantity - a.stockQuantity;
        case 'newest':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
  }, [books, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pageBooks = filteredBooks.slice(pageStart, pageStart + PAGE_SIZE);

  const pageIds = pageBooks.map((book) => book.id);
  const allCurrentPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));

  const toggleSelectAllOnPage = (checked: boolean) => {
    if (checked) {
      const merged = new Set([...selectedIds, ...pageIds]);
      setSelectedIds(Array.from(merged));
      return;
    }
    setSelectedIds(selectedIds.filter((id) => !pageIds.includes(id)));
  };

  const toggleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      return;
    }
    setSelectedIds((prev) => prev.filter((selectedId) => selectedId !== id));
  };

  const handleBulkDelete = () => {
    onDeleteMany(selectedIds);
    setSelectedIds([]);
    setIsBulkDeleteOpen(false);
  };

  const handleSingleDelete = () => {
    if (!bookToDelete) return;
    onDeleteOne(bookToDelete);
    setSelectedIds((prev) => prev.filter((id) => id !== bookToDelete));
    setBookToDelete(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by title, author, or ISBN..."
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            className="h-9 rounded-md border bg-white px-3 text-sm"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as SortOption);
              setCurrentPage(1);
            }}
          >
            <option value="newest">Newest first</option>
            <option value="title-asc">Title A-Z</option>
            <option value="title-desc">Title Z-A</option>
            <option value="price-low">Price low-high</option>
            <option value="price-high">Price high-low</option>
            <option value="stock-low">Stock low-high</option>
            <option value="stock-high">Stock high-low</option>
          </select>

          <Button
            variant="destructive"
            disabled={selectedIds.length === 0}
            onClick={() => setIsBulkDeleteOpen(true)}
          >
            Delete Selected ({selectedIds.length})
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-stone-50/70">
              <TableHead className="w-10">
                <Checkbox checked={allCurrentPageSelected} onCheckedChange={(checked) => toggleSelectAllOnPage(Boolean(checked))} />
              </TableHead>
              <TableHead className="w-16">Cover</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageBooks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-28 text-center text-muted-foreground">
                  No books found.
                </TableCell>
              </TableRow>
            ) : (
              pageBooks.map((book) => (
                <TableRow key={book.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedIds.includes(book.id)}
                      onCheckedChange={(checked) => toggleSelectOne(book.id, Boolean(checked))}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="relative h-14 w-10 overflow-hidden rounded border">
                      <Image src={book.coverImageUrl} alt={book.title} fill className="object-cover" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-[220px]">
                      <p className="truncate font-semibold">{book.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{book.author}</p>
                    </div>
                  </TableCell>
                  <TableCell>{categoryMap.get(book.categoryId) ?? 'Uncategorized'}</TableCell>
                  <TableCell>{formatPrice(book.price)}</TableCell>
                  <TableCell className={book.stockQuantity < 5 ? 'font-semibold text-amber-700' : ''}>
                    {book.stockQuantity}
                  </TableCell>
                  <TableCell>{formatDate(book.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/book/${book.id}`} target="_blank">
                          <ExternalLink size={16} />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/admin/books/edit/${book.id}`}>
                          <Edit2 size={16} />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:bg-red-50"
                        onClick={() => setBookToDelete(book.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setCurrentPage} />

      <ConfirmModal
        isOpen={Boolean(bookToDelete)}
        onClose={() => setBookToDelete(null)}
        onConfirm={handleSingleDelete}
        title="Delete Book"
        description="This book will be removed permanently from your catalog."
      />

      <ConfirmModal
        isOpen={isBulkDeleteOpen}
        onClose={() => setIsBulkDeleteOpen(false)}
        onConfirm={handleBulkDelete}
        title="Delete Selected Books"
        description={`You are about to delete ${selectedIds.length} selected books. This action cannot be undone.`}
      />
    </div>
  );
};
