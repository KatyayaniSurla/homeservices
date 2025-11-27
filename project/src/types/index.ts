export interface Service {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  icon: string;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Professional {
  id: string;
  name: string;
  email: string;
  phone: string;
  services: string[];
  rating: number;
  completedJobs: number;
  hourlyRate: number;
  availability: string[];
  earnings: number;
}

export interface Booking {
  id: string;
  userId: string;
  professionalId: string;
  serviceId: string;
  date: string;
  time: string;
  address: string;
  notes: string;
  status: 'pending' | 'assigned' | 'completed' | 'cancelled';
  rating?: number;
  review?: string;
  createdAt: string;
  amount: number;
}

export type UserType = 'customer' | 'professional' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserType;
  phone?: string;
  address?: string;
  services?: string[];
  rating?: number;
  completedJobs?: number;
  hourlyRate?: number;
  availability?: string[];
  earnings?: number;
}

export interface AdminStats {
  totalUsers: number;
  totalProfessionals: number;
  totalServices: number;
  totalBookings: number;
  totalRevenue: number;
  monthlyRevenue: number[];
  recentBookings: Booking[];
}