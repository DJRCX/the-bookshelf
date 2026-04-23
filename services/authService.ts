import { Customer } from '@/types';
import { storage } from '@/lib/localStorage';
import { ADMIN_SESSION_COOKIE, STORAGE_KEYS } from '@/lib/constants';
import { hashPassword } from '@/lib/utils';
import { customerService } from './customerService';

export const authService = {
  loginAdmin: (username: string, password: string): boolean => {
    const adminUser = process.env.NEXT_PUBLIC_ADMIN_USERNAME || 'admin';
    const adminPass = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';

    if (username === adminUser && password === adminPass) {
      const session = {
        username,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24h
      };
      storage.set(STORAGE_KEYS.ADMIN_SESSION, session);
      if (typeof document !== 'undefined') {
        const expiresAt = new Date(session.expiresAt);
        document.cookie = `${ADMIN_SESSION_COOKIE}=${encodeURIComponent(session.expiresAt)}; expires=${expiresAt.toUTCString()}; path=/; SameSite=Lax`;
      }
      return true;
    }
    return false;
  },

  isAdminLoggedIn: (): boolean => {
    const session = storage.get<{ username: string; expiresAt: string } | null>(
      STORAGE_KEYS.ADMIN_SESSION,
      null
    );
    if (!session) return false;
    
    const isExpired = new Date(session.expiresAt).getTime() < Date.now();
    if (isExpired) {
      storage.remove(STORAGE_KEYS.ADMIN_SESSION);
      return false;
    }
    return true;
  },

  logoutAdmin: () => {
    storage.remove(STORAGE_KEYS.ADMIN_SESSION);
    if (typeof document !== 'undefined') {
      document.cookie = `${ADMIN_SESSION_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    }
  },

  loginCustomer: (email: string, password: string): { success: boolean; customer?: Customer; message?: string } => {
    const customer = customerService.getCustomerByEmail(email);
    if (!customer || !customer.password) {
      return { success: false, message: 'Invalid email or password.' };
    }

    if (customer.password !== hashPassword(password)) {
      return { success: false, message: 'Invalid email or password.' };
    }

    // Update last login
    customerService.updateCustomer(customer.id, { lastLogin: new Date().toISOString() });

    return { success: true, customer };
  },
};
