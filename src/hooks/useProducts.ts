import { useCallback, useState } from 'react';

import { productService } from '../services';
import { PaginatedResponse, PaginationParams, Product, ProductFilter, ProductPayload } from '../types';
import { toastManager } from '../utils';
import { useAsync } from './useAsync';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Omit<PaginatedResponse<Product>, 'data'>>({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  });

  const getProductsAsync = useAsync(productService.getProducts, {
    onSuccess: (response) => {
      setProducts(response.data);
      setPagination({
        page: response.page,
        pageSize: response.pageSize,
        total: response.total,
        totalPages: response.totalPages,
      });
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getProductByIdAsync = useAsync(productService.getProductById, {
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const searchProductsAsync = useAsync(productService.searchProducts, {
    onSuccess: (response) => {
      setProducts(response.data);
      setPagination({
        page: response.page,
        pageSize: response.pageSize,
        total: response.total,
        totalPages: response.totalPages,
      });
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getProductsByCategoryAsync = useAsync(productService.getProductsByCategory, {
    onSuccess: (response) => {
      setProducts(response.data);
      setPagination({
        page: response.page,
        pageSize: response.pageSize,
        total: response.total,
        totalPages: response.totalPages,
      });
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const createProductAsync = useAsync(productService.createProduct, {
    onSuccess: () => {
      toastManager.publishSuccess('Product created successfully');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const updateProductAsync = useAsync(productService.updateProduct, {
    onSuccess: () => {
      toastManager.publishSuccess('Product updated successfully');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const deleteProductAsync = useAsync(productService.deleteProduct, {
    onSuccess: () => {
      toastManager.publishSuccess('Product deleted successfully');
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getProducts = useCallback(
    (filters?: ProductFilter & PaginationParams) => {
      return getProductsAsync.execute(filters);
    },
    [getProductsAsync]
  );

  const getProductById = useCallback(
    (id: string) => {
      return getProductByIdAsync.execute(id);
    },
    [getProductByIdAsync]
  );

  const searchProducts = useCallback(
    (query: string, params?: PaginationParams) => {
      return searchProductsAsync.execute(query, params);
    },
    [searchProductsAsync]
  );

  const getProductsByCategory = useCallback(
    (category: string, params?: PaginationParams) => {
      return getProductsByCategoryAsync.execute(category, params);
    },
    [getProductsByCategoryAsync]
  );

  const createProduct = useCallback(
    (payload: ProductPayload) => {
      return createProductAsync.execute(payload);
    },
    [createProductAsync]
  );

  const updateProduct = useCallback(
    (id: string, payload: Partial<ProductPayload>) => {
      return updateProductAsync.execute(id, payload);
    },
    [updateProductAsync]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      return deleteProductAsync.execute(id);
    },
    [deleteProductAsync]
  );

  return {
    products,
    pagination,
    product: getProductByIdAsync.value,
    getProducts,
    getProductById,
    searchProducts,
    getProductsByCategory,
    createProduct,
    updateProduct,
    deleteProduct,
    isLoading:
      getProductsAsync.isLoading ||
      getProductByIdAsync.isLoading ||
      searchProductsAsync.isLoading ||
      getProductsByCategoryAsync.isLoading ||
      createProductAsync.isLoading ||
      updateProductAsync.isLoading ||
      deleteProductAsync.isLoading,
    error:
      getProductsAsync.error ||
      getProductByIdAsync.error ||
      searchProductsAsync.error ||
      getProductsByCategoryAsync.error ||
      createProductAsync.error ||
      updateProductAsync.error ||
      deleteProductAsync.error,
  };
};
