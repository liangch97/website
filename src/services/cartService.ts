import apiClient from '../api/client';
import {
  AddToCartRequest,
  Cart,
  CartCheckoutRequest,
  CartItem,
  CheckoutResponse,
  UpdateCartItemRequest,
} from '../types';
import { withErrorHandling } from '../utils';

class CartService {
  getCart(): Promise<Cart> {
    return withErrorHandling(() => apiClient.get<Cart>('/cart'));
  }

  addItem(payload: AddToCartRequest): Promise<Cart> {
    return withErrorHandling(() => apiClient.post<Cart>('/cart/items', payload));
  }

  updateItem(itemId: string, payload: UpdateCartItemRequest): Promise<CartItem> {
    return withErrorHandling(() =>
      apiClient.put<CartItem>(`/cart/items/${itemId}`, payload)
    );
  }

  removeItem(itemId: string): Promise<Cart> {
    return withErrorHandling(() =>
      apiClient.delete<Cart>(`/cart/items/${itemId}`)
    );
  }

  clear(): Promise<void> {
    return withErrorHandling(() => apiClient.delete<void>('/cart'));
  }

  checkout(payload: CartCheckoutRequest): Promise<CheckoutResponse> {
    return withErrorHandling(() =>
      apiClient.post<CheckoutResponse>('/cart/checkout', payload)
    );
  }
}

export const cartService = new CartService();
