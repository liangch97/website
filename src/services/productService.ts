import apiClient from '../api/client';
import {
  PaginatedResponse,
  PaginationParams,
  Product,
  ProductFilter,
  ProductPayload,
} from '../types';
import { withErrorHandling } from '../utils';

class ProductService {
  getProducts(
    filters?: ProductFilter & PaginationParams
  ): Promise<PaginatedResponse<Product>> {
    return withErrorHandling(() =>
      apiClient.get<PaginatedResponse<Product>>('/products', filters)
    );
  }

  getProductById(id: string): Promise<Product> {
    return withErrorHandling(() => apiClient.get<Product>(`/products/${id}`));
  }

  getProductsByCategory(
    category: string,
    params?: PaginationParams
  ): Promise<PaginatedResponse<Product>> {
    return withErrorHandling(() =>
      apiClient.get<PaginatedResponse<Product>>(`/products/category/${category}`, params)
    );
  }

  searchProducts(
    query: string,
    params?: PaginationParams
  ): Promise<PaginatedResponse<Product>> {
    return withErrorHandling(() =>
      apiClient.get<PaginatedResponse<Product>>('/products/search', { query, ...params })
    );
  }

  createProduct(payload: ProductPayload): Promise<Product> {
    return withErrorHandling(() => apiClient.post<Product>('/products', payload));
  }

  updateProduct(id: string, payload: Partial<ProductPayload>): Promise<Product> {
    return withErrorHandling(() => apiClient.put<Product>(`/products/${id}`, payload));
  }

  deleteProduct(id: string): Promise<void> {
    return withErrorHandling(() => apiClient.delete<void>(`/products/${id}`));
  }
}

export const productService = new ProductService();
