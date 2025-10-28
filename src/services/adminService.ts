import apiClient from '../api/client';
import {
  AdminProduct,
  AdminProductListResponse,
  AdminUser,
  AdminUserListParams,
  AdminUserListResponse,
  DashboardStats,
  Order,
  PaginatedResponse,
  PaginationParams,
  UpdateOrderStatusRequest,
} from '../types';
import { withErrorHandling } from '../utils';

class AdminService {
  getDashboardStats(): Promise<DashboardStats> {
    return withErrorHandling(() => apiClient.get<DashboardStats>('/admin/dashboard'));
  }

  getUsers(params?: AdminUserListParams): Promise<AdminUserListResponse> {
    return withErrorHandling(() =>
      apiClient.get<AdminUserListResponse>('/admin/users', params)
    );
  }

  getUserById(id: string): Promise<AdminUser> {
    return withErrorHandling(() => apiClient.get<AdminUser>(`/admin/users/${id}`));
  }

  updateUserRole(id: string, role: 'user' | 'admin'): Promise<AdminUser> {
    return withErrorHandling(() =>
      apiClient.patch<AdminUser>(`/admin/users/${id}/role`, { role })
    );
  }

  deleteUser(id: string): Promise<void> {
    return withErrorHandling(() => apiClient.delete<void>(`/admin/users/${id}`));
  }

  getProducts(params?: PaginationParams): Promise<AdminProductListResponse> {
    return withErrorHandling(() =>
      apiClient.get<AdminProductListResponse>('/admin/products', params)
    );
  }

  getOrders(params?: PaginationParams): Promise<PaginatedResponse<Order>> {
    return withErrorHandling(() =>
      apiClient.get<PaginatedResponse<Order>>('/admin/orders', params)
    );
  }

  updateOrderStatus(id: string, payload: UpdateOrderStatusRequest): Promise<Order> {
    return withErrorHandling(() =>
      apiClient.patch<Order>(`/admin/orders/${id}/status`, payload)
    );
  }
}

export const adminService = new AdminService();
