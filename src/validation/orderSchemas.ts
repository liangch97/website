import { z } from 'zod';

export const orderAddressSchema = z.object({
  street: z
    .string()
    .min(1, 'Street is required')
    .max(200, 'Street must be less than 200 characters'),
  city: z
    .string()
    .min(1, 'City is required')
    .max(100, 'City must be less than 100 characters'),
  state: z
    .string()
    .min(1, 'State is required')
    .max(100, 'State must be less than 100 characters'),
  postalCode: z
    .string()
    .min(1, 'Postal code is required')
    .max(20, 'Postal code must be less than 20 characters'),
  country: z
    .string()
    .min(1, 'Country is required')
    .max(100, 'Country must be less than 100 characters'),
});

const orderItemSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z
    .number({ invalid_type_error: 'Quantity must be a number' })
    .int('Quantity must be an integer')
    .positive('Quantity must be positive'),
  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .nonnegative('Price must be non-negative'),
  variantId: z.string().optional(),
});

export const createOrderSchema = z.object({
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
  shippingAddress: orderAddressSchema,
  billingAddress: orderAddressSchema,
  paymentMethod: z.enum(['card', 'paypal', 'cash_on_delivery'], {
    errorMap: () => ({ message: 'Invalid payment method' }),
  }),
});

export const checkoutSchema = z.object({
  cartId: z.string().min(1, 'Cart ID is required'),
  paymentMethod: z.enum(['card', 'paypal', 'cash_on_delivery'], {
    errorMap: () => ({ message: 'Invalid payment method' }),
  }),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled'], {
    errorMap: () => ({ message: 'Invalid order status' }),
  }),
});

export type OrderAddressFormData = z.infer<typeof orderAddressSchema>;
export type CreateOrderFormData = z.infer<typeof createOrderSchema>;
export type CheckoutFormData = z.infer<typeof checkoutSchema>;
export type UpdateOrderStatusFormData = z.infer<typeof updateOrderStatusSchema>;
