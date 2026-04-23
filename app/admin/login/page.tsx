'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminLoginSchema, AdminLoginSchema } from '@/lib/validators';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const { setAdmin } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<AdminLoginSchema>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: '', // For admin, this is username
      password: '',
    },
  });

  const onSubmit = (values: AdminLoginSchema) => {
    setIsLoading(true);
    const success = authService.loginAdmin(values.email, values.password);
    
    if (success) {
      setAdmin(true);
      toast.success('Admin login successful!');
      router.push('/admin');
    } else {
      toast.error('Invalid admin credentials');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border overflow-hidden">
        <div className="bg-primary-900 p-8 text-center space-y-2">
          <div className="h-12 w-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 text-white">
            <Lock size={24} />
          </div>
          <h1 className="text-2xl font-bold font-serif text-white">Admin Portal</h1>
          <p className="text-stone-300 text-sm">Sign in to manage your bookstore</p>
        </div>

        <div className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="Admin username" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary-900 hover:bg-primary-800 h-11" disabled={isLoading}>
                {isLoading ? 'Authenticating...' : 'Access Dashboard'}
              </Button>
            </form>
          </Form>
        </div>

        <div className="p-4 bg-stone-50 border-t text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
            The Book Shelf • System v1.0
          </p>
        </div>
      </div>
    </div>
  );
}
