'use client';

import { Bell, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export const AdminHeader = () => {
  const pathname = usePathname();
  
  // Format pathname to title
  const getTitle = () => {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length === 1) return 'Dashboard';
    const lastPart = parts[parts.length - 1];
    return lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
  };

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-40">
      <h1 className="text-xl font-bold font-serif">{getTitle()}</h1>

      <div className="flex items-center space-x-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Quick search..."
            className="pl-10 pr-4 py-2 border rounded-md text-sm bg-stone-50 focus:bg-white outline-none focus:ring-1 focus:ring-primary-900 w-64 transition-all"
          />
        </div>

        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} className="text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </Button>

        <div className="flex items-center space-x-3 pl-4 border-l">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold">Admin User</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Master Access</p>
          </div>
          <div className="h-9 w-9 rounded-full bg-primary-900 flex items-center justify-center text-white font-bold text-sm">
            AD
          </div>
        </div>
      </div>
    </header>
  );
};
