import { useCallback, useState } from 'react';

import { orderService } from '../services';
import { Order, PaginatedResponse, PaginationParams, UpdateOrderStatusRequest } from '../types';
import { toastManager } from '../utils';
import { useAsync } from './useAsync';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const getOrdersAsync = useAsync(orderService.getOrders, {
    onSuccess: (response) => {
      setOrders(response.data);
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getOrderByIdAsync = useAsync(orderService.getOrderById, {
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const createOrderAsync = useAsync(orderService.createOrder, {
    onSuccess: (order) => {
      setOrders((prev) => [order, ...prev]);
      toastManager.publishSuccess('Order created successfully');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const updateOrderStatusAsync = useAsync(orderService.updateOrderStatus, {
    onSuccess: (order) => {
      setOrders((prev) => prev.map((item) => (item.id === order.id ? order : item)));
      toastManager.publishSuccess('Order status updated');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getOrders = useCallback(
    (params?: PaginationParams) => {
      return getOrdersAsync.execute(params);
    },
    [getOrdersAsync]
  );

  const getOrderById = useCallback(
    (id: string) => {
      return getOrderByIdAsync.execute(id);
    },
    [getOrderByIdAsync]
  );

  const createOrder = useCallback(
    (payload: Parameters<typeof orderService.createOrder>[0]) => {
      return createOrderAsync.execute(payload);
    },
    [createOrderAsync]
  );

  const updateOrderStatus = useCallback(
    (id: string, payload: UpdateOrderStatusRequest) => {
      return updateOrderStatusAsync.execute(id, payload);
    },
    [updateOrderStatusAsync]
  );

  return {
    orders,
    order: getOrderByIdAsync.value,
    getOrders,
    getOrderById,
    createOrder,
    updateOrderStatus,
    isLoading:
      getOrdersAsync.isLoading ||
      getOrderByIdAsync.isLoading ||
      createOrderAsync.isLoading ||
      updateOrderStatusAsync.isLoading,
    error:
      getOrdersAsync.error ||
      getOrderByIdAsync.error ||
      createOrderAsync.error ||
      updateOrderStatusAsync.error,
  };
};
