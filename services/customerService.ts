import { Customer } from '@/types';
import { storage } from '@/lib/localStorage';
import { STORAGE_KEYS } from '@/lib/constants';
import { nanoid } from 'nanoid';
import { hashPassword } from '@/lib/utils';

export const customerService = {
  getAllCustomers: (): Customer[] => {
    return storage.get<Customer[]>(STORAGE_KEYS.CUSTOMERS, []);
  },

  getCustomerById: (id: string): Customer | undefined => {
    return customerService.getAllCustomers().find((c) => c.id === id);
  },

  getCustomerByEmail: (email: string): Customer | undefined => {
    return customerService.getAllCustomers().find((c) => c.email.toLowerCase() === email.toLowerCase());
  },

  registerCustomer: (data: Omit<Customer, 'id' | 'createdAt'>): { success: boolean; customer?: Customer; message?: string } => {
    const customers = customerService.getAllCustomers();
    
    if (customerService.getCustomerByEmail(data.email)) {
      return { success: false, message: 'Email already registered.' };
    }

    const newCustomer: Customer = {
      ...data,
      id: nanoid(),
      password: data.password ? hashPassword(data.password) : undefined,
      createdAt: new Date().toISOString(),
    };

    storage.set(STORAGE_KEYS.CUSTOMERS, [...customers, newCustomer]);
    return { success: true, customer: newCustomer };
  },

  updateCustomer: (id: string, data: Partial<Customer>): Customer | undefined => {
    const customers = customerService.getAllCustomers();
    const index = customers.findIndex((c) => c.id === id);
    if (index === -1) return undefined;

    const updatedCustomer = { ...customers[index], ...data };
    customers[index] = updatedCustomer;
    storage.set(STORAGE_KEYS.CUSTOMERS, customers);
    return updatedCustomer;
  },
};
