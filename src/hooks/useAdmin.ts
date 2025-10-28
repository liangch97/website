import { useCallback, useState } from 'react';

import { adminService } from '../services';
import { AdminProduct, AdminUser, AdminUserListParams, DashboardStats, Order, PaginationParams } from '../types';
import { toastManager } from '../utils';
import { useAsync } from './useAsync';

export const useAdmin = () => {
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const getDashboardStatsAsync = useAsync(adminService.getDashboardStats, {
    onSuccess: (data) => {
      setDashboardStats(data);
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getUsersAsync = useAsync(adminService.getUsers, {
    onSuccess: (response) => {
      setUsers(response.data);
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getUserByIdAsync = useAsync(adminService.getUserById, {
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const updateUserRoleAsync = useAsync(adminService.updateUserRole, {
    onSuccess: (user) => {
      setUsers((prev) => prev.map((item) => (item.id === user.id ? user : item)));
      toastManager.publishSuccess('User role updated');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const deleteUserAsync = useAsync(adminService.deleteUser, {
    onSuccess: (_, [userId]) => {
      setUsers((prev) => prev.filter((user) => user.id !== userId));
      toastManager.publishSuccess('User deleted successfully');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getProductsAsync = useAsync(adminService.getProducts, {
    onSuccess: (response) => {
      setProducts(response.data);
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getOrdersAsync = useAsync(adminService.getOrders, {
    onSuccess: (response) => {
      setOrders(response.data);
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const updateOrderStatusAsync = useAsync(adminService.updateOrderStatus, {
    onSuccess: (order) => {
      setOrders((prev) => prev.map((item) => (item.id === order.id ? order : item)));
      toastManager.publishSuccess('Order status updated');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getDashboardStats = useCallback(() => {
    return getDashboardStatsAsync.execute();
  }, [getDashboardStatsAsync]);

  const getUsers = useCallback(
    (params?: AdminUserListParams) => {
      return getUsersAsync.execute(params);
    },
    [getUsersAsync]
  );

  const getUserById = useCallback(
    (id: string) => {
      return getUserByIdAsync.execute(id);
    },
    [getUserByIdAsync]
  );

  const updateUserRole = useCallback(
    (id: string, role: 'user' | 'admin') => {
      return updateUserRoleAsync.execute(id, role);
    },
    [updateUserRoleAsync]
  );

  const deleteUser = useCallback(
    (id: string) => {
      return deleteUserAsync.execute(id);
    },
    [deleteUserAsync]
  );

  const getProducts = useCallback(
    (params?: PaginationParams) => {
      return getProductsAsync.execute(params);
    },
    [getProductsAsync]
  );

  const getOrders = useCallback(
    (params?: PaginationParams) => {
      return getOrdersAsync.execute(params);
    },
    [getOrdersAsync]
  );

  const updateOrderStatus = useCallback(
    (id: string, payload: Parameters<typeof adminService.updateOrderStatus>[1]) => {
      return updateOrderStatusAsync.execute(id, payload);
    },
    [updateOrderStatusAsync]
  );

  return {
    dashboardStats,
    users,
    products,
    orders,
    user: getUserByIdAsync.value,
    getDashboardStats,
    getUsers,
    getUserById,
    updateUserRole,
    deleteUser,
    getProducts,
    getOrders,
    updateOrderStatus,
    isLoading:
      getDashboardStatsAsync.isLoading ||
      getUsersAsync.isLoading ||
      getUserByIdAsync.isLoading ||
      updateUserRoleAsync.isLoading ||
      deleteUserAsync.isLoading ||
      getProductsAsync.isLoading ||
      getOrdersAsync.isLoading ||
      updateOrderStatusAsync.isLoading,
    error:
      getDashboardStatsAsync.error ||
      getUsersAsync.error ||
      getUserByIdAsync.error ||
      updateUserRoleAsync.error ||
      deleteUserAsync.error ||
      getProductsAsync.error ||
      getOrdersAsync.error ||
      updateOrderStatusAsync.error,
  };
};
