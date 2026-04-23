'use client';

import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { authService } from '@/services/authService';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAdmin, setAdmin } = useAuthStore();
  const router = useRouter();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const hasSession = isAdmin || authService.isAdminLoggedIn();
    if (!hasSession) {
      router.push('/admin/login');
      return;
    }
    if (!isAdmin) {
      setAdmin(true);
    }
    setIsReady(true);
  }, [isAdmin, router, setAdmin]);

  if (!isReady) return <div className="h-screen flex items-center justify-center"><LoadingSpinner size={40} /></div>;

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
