'use client';

import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { authService } from '@/services/authService';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAdmin, setAdmin } = useAuthStore();
  const router = useRouter();
  const hasSession = isAdmin || authService.isAdminLoggedIn();

  useEffect(() => {
    if (!hasSession) {
      router.push('/admin/login');
      return;
    }
    if (!isAdmin) {
      setAdmin(true);
    }
  }, [hasSession, isAdmin, router, setAdmin]);

  if (!hasSession) return <div className="h-screen flex items-center justify-center"><LoadingSpinner size={40} /></div>;

  return (
    <div className="flex h-screen overflow-hidden bg-stone-100">
      <AdminSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <AdminHeader />
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
