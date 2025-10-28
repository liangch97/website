import { useCallback } from 'react';

import { cartService } from '../services';
import { useCartStore } from '../state';
import { AddToCartRequest, CartCheckoutRequest, UpdateCartItemRequest } from '../types';
import { toastManager } from '../utils';
import { useAsync } from './useAsync';

export const useCart = () => {
  const { cart, updateItem, setCart, clearCart, setLoading, setError, isLoading } = useCartStore();

  const getCartAsync = useAsync(cartService.getCart, {
    onSuccess: (response) => {
      setCart(response);
    },
    onError: (error) => {
      setError(error.message);
      toastManager.publishError(error.message);
    },
  });

  const addItemAsync = useAsync(cartService.addItem, {
    onSuccess: (response) => {
      setCart(response);
      toastManager.publishSuccess('Item added to cart');
    },
    onError: (error) => {
      setError(error.message);
      toastManager.publishError(error.message);
    },
  });

  const updateItemAsync = useAsync(cartService.updateItem, {
    onSuccess: (response) => {
      updateItem(response.id, response.quantity);
    },
    onError: (error) => {
      setError(error.message);
      toastManager.publishError(error.message);
    },
  });

  const removeItemAsync = useAsync(cartService.removeItem, {
    onSuccess: (response) => {
      setCart(response);
    },
    onError: (error) => {
      setError(error.message);
      toastManager.publishError(error.message);
    },
  });

  const checkoutAsync = useAsync(cartService.checkout, {
    onSuccess: () => {
      clearCart();
      toastManager.publishSuccess('Checkout complete');
    },
    onError: (error) => {
      setError(error.message);
      toastManager.publishError(error.message);
    },
  });

  const runWithLoading = useCallback(
    <T>(promise: Promise<T>) =>
      promise.finally(() => {
        setLoading(false);
      }),
    [setLoading]
  );

  const loadCart = useCallback(() => {
    setLoading(true);
    setError(undefined);
    return runWithLoading(getCartAsync.execute());
  }, [getCartAsync, runWithLoading, setError, setLoading]);

  const addToCart = useCallback(
    (payload: AddToCartRequest) => {
      setLoading(true);
      setError(undefined);
      return runWithLoading(addItemAsync.execute(payload));
    },
    [addItemAsync, runWithLoading, setError, setLoading]
  );

  const updateCartItem = useCallback(
    (itemId: string, payload: UpdateCartItemRequest) => {
      setLoading(true);
      setError(undefined);
      return runWithLoading(updateItemAsync.execute(itemId, payload));
    },
    [runWithLoading, setError, setLoading, updateItemAsync]
  );

  const removeCartItem = useCallback(
    (itemId: string) => {
      setLoading(true);
      setError(undefined);
      return runWithLoading(removeItemAsync.execute(itemId));
    },
    [removeItemAsync, runWithLoading, setError, setLoading]
  );

  const checkout = useCallback(
    (payload: CartCheckoutRequest) => {
      setLoading(true);
      setError(undefined);
      return runWithLoading(checkoutAsync.execute(payload));
    },
    [checkoutAsync, runWithLoading, setError, setLoading]
  );

  return {
    cart,
    isLoading,
    loadCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    checkout,
    error:
      getCartAsync.error ||
      addItemAsync.error ||
      updateItemAsync.error ||
      removeItemAsync.error ||
      checkoutAsync.error,
  };
};
