'use client';

import Link from 'next/link';
import { Home, BookOpen, ShoppingCart, User } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cartStore';

export const BottomNav = () => {
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.itemCount());

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Browse', href: '/catalogue', icon: BookOpen },
    { label: 'Cart', href: '/cart', icon: ShoppingCart, badge: itemCount },
    { label: 'Profile', href: '/login', icon: User }, // Redirects to profile if logged in
  ];

  // Don't show bottom nav on admin routes
  if (pathname.startsWith('/admin')) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t md:hidden h-16">
      <div className="flex h-full items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center space-y-1 w-full h-full relative',
                isActive ? 'text-primary-900' : 'text-muted-foreground'
              )}
            >
              <div className="relative">
                <Icon size={20} className={isActive ? 'scale-110' : ''} />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary-900 text-[8px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-900" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
