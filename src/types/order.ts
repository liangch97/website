import { CartItem } from './cart';
import { Product } from './product';

export interface OrderItem {
  id: string;
  product: Product;
  productId: string;
  quantity: number;
  price: number;
}

export interface OrderAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: OrderAddress;
  billingAddress: OrderAddress;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderRequest {
  items: Array<{
    productId: string;
    quantity: number;
    price: number;
    variantId?: string;
  }>;
  shippingAddress: OrderAddress;
  billingAddress: OrderAddress;
  paymentMethod: 'card' | 'paypal' | 'cash_on_delivery';
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
}

export interface CheckoutResponse {
  order: Order;
  clientSecret?: string;
}

export interface CartCheckoutRequest {
  cartId: string;
  paymentMethod: 'card' | 'paypal' | 'cash_on_delivery';
}
