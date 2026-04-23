'use client';

import { useState } from 'react';
import { Category } from '@/types';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConfirmModal } from '@/components/shared/ConfirmModal';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Edit2, Plus, Save, Trash2, X } from 'lucide-react';

interface CategoryFormProps {
  categories: Category[];
  getBookCount: (categoryId: string) => number;
  onCreate: (name: string) => void;
  onUpdate: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export const CategoryForm = ({
  categories,
  getBookCount,
  onCreate,
  onUpdate,
  onDelete,
}: CategoryFormProps) => {
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const resetEditor = () => {
    setEditingId(null);
    setEditingName('');
  };

  const handleCreate = () => {
    const value = newName.trim();
    if (!value) return;
    onCreate(value);
    setNewName('');
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    const value = editingName.trim();
    if (!value) return;
    onUpdate(editingId, value);
    resetEditor();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold font-serif">Add Category</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            placeholder="Category name"
          />
          <Button onClick={handleCreate} className="bg-primary-900 hover:bg-primary-800">
            <Plus size={16} className="mr-2" />
            Add
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-stone-50/70">
              <TableHead>Name</TableHead>
              <TableHead>Books</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-28 text-center text-muted-foreground">
                  No categories yet.
                </TableCell>
              </TableRow>
            ) : (
              categories.map((category) => {
                const bookCount = getBookCount(category.id);
                const isEditing = editingId === category.id;

                return (
                  <TableRow key={category.id}>
                    <TableCell>
                      {isEditing ? (
                        <Input
                          value={editingName}
                          onChange={(event) => setEditingName(event.target.value)}
                          placeholder="Category name"
                        />
                      ) : (
                        <span className="font-medium">{category.name}</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className={bookCount > 0 ? 'font-semibold text-amber-700' : ''}>{bookCount}</span>
                    </TableCell>
                    <TableCell>{formatDate(category.createdAt)}</TableCell>
                    <TableCell className="text-right">
                      {isEditing ? (
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" onClick={handleSaveEdit}>
                            <Save size={16} />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={resetEditor}>
                            <X size={16} />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setEditingId(category.id);
                              setEditingName(category.name);
                            }}
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-red-50 disabled:text-muted-foreground disabled:hover:bg-transparent"
                            disabled={bookCount > 0}
                            onClick={() => setDeleteId(category.id)}
                            title={bookCount > 0 ? 'Remove books from this category first' : 'Delete category'}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (!deleteId) return;
          onDelete(deleteId);
          setDeleteId(null);
        }}
        title="Delete Category"
        description="This category will be removed permanently."
      />
    </div>
  );
};
