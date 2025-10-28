import apiClient from '../api/client';
import {
  CreateOrderRequest,
  Order,
  PaginatedResponse,
  PaginationParams,
  UpdateOrderStatusRequest,
} from '../types';
import { withErrorHandling } from '../utils';

class OrderService {
  getOrders(params?: PaginationParams): Promise<PaginatedResponse<Order>> {
    return withErrorHandling(() =>
      apiClient.get<PaginatedResponse<Order>>('/orders', params)
    );
  }

  getOrderById(id: string): Promise<Order> {
    return withErrorHandling(() => apiClient.get<Order>(`/orders/${id}`));
  }

  createOrder(payload: CreateOrderRequest): Promise<Order> {
    return withErrorHandling(() => apiClient.post<Order>('/orders', payload));
  }

  updateOrderStatus(id: string, payload: UpdateOrderStatusRequest): Promise<Order> {
    return withErrorHandling(() => apiClient.patch<Order>(`/orders/${id}/status`, payload));
  }

  getAllOrders(params?: PaginationParams): Promise<PaginatedResponse<Order>> {
    return withErrorHandling(() =>
      apiClient.get<PaginatedResponse<Order>>('/admin/orders', params)
    );
  }
}

export const orderService = new OrderService();
