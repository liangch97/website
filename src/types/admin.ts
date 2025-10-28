import { Order, Product, User } from './index';
import { PaginatedResponse, PaginationParams } from './common';

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  salesByMonth: Array<{ month: string; total: number }>;
}

export interface AdminUser extends User {
  lastLogin: string | null;
  orderCount: number;
  totalSpent: number;
}

export interface AdminProduct extends Product {
  totalSold: number;
  totalRevenue: number;
}

export type AdminUserListResponse = PaginatedResponse<AdminUser>;
export type AdminProductListResponse = PaginatedResponse<AdminProduct>;

export type AdminUserListParams = PaginationParams & {
  search?: string;
  role?: string;
};
