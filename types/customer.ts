export interface Customer {
  id: string;
  fullName: string;
  email: string;
  password?: string; // Hashed password
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  createdAt: string;
  lastLogin?: string;
}
