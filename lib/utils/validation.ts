import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  description: z.string().min(10, 'Description must be at least 10 characters long'),
  price: z.number({ invalid_type_error: 'Price must be a number' }).positive('Price must be positive'),
  category: z.string().min(2, 'Category must be at least 2 characters long'),
  imageUrl: z.string().url('Please enter a valid image URL'),
  stock: z.number({ invalid_type_error: 'Stock must be a number' }).int('Stock must be an integer').min(0, 'Stock cannot be negative')
});

export const orderStatusSchema = z.object({
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
});

export type ProductFormData = z.infer<typeof productSchema>;
export type OrderStatusFormData = z.infer<typeof orderStatusSchema>;
