import { z } from 'zod';

const productVariantSchema = z.object({
  name: z
    .string()
    .min(1, 'Variant name is required')
    .max(100, 'Variant name must be less than 100 characters'),
  sku: z
    .string()
    .min(1, 'SKU is required')
    .max(50, 'SKU must be less than 50 characters'),
  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .nonnegative('Price must be non-negative'),
  stock: z
    .number({ invalid_type_error: 'Stock must be a number' })
    .int('Stock must be an integer')
    .nonnegative('Stock must be non-negative'),
});

const productImageSchema = z.object({
  url: z.string().url('Image URL must be valid'),
  altText: z.string().optional(),
});

export const productSchema = z.object({
  name: z
    .string()
    .min(1, 'Product name is required')
    .max(150, 'Product name must be less than 150 characters'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(2000, 'Description must be less than 2000 characters'),
  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .nonnegative('Price must be non-negative'),
  stock: z
    .number({ invalid_type_error: 'Stock must be a number' })
    .int('Stock must be an integer')
    .nonnegative('Stock must be non-negative'),
  category: z
    .string()
    .min(1, 'Category is required')
    .max(100, 'Category must be less than 100 characters'),
  tags: z.array(z.string()).optional(),
  variants: z.array(productVariantSchema).optional(),
  images: z.array(productImageSchema).optional(),
});

export const productFilterSchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  tags: z.array(z.string()).optional(),
  sortBy: z.enum(['price', 'name', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type ProductFormData = z.infer<typeof productSchema>;
export type ProductFilterFormData = z.infer<typeof productFilterSchema>;
