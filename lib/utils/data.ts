import { User, Product, Order } from '@/lib/types';

export const users: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    passwordHash: '$2b$10$Pn9uH..LnCQa.1Hd5PDya.rmKl.TlDGbSgzJq9m5RJqRHVUuSWVJu'
  },
  {
    id: '2',
    email: 'user@example.com',
    name: 'Regular User',
    role: 'user',
    passwordHash: '$2b$10$Pn9uH..LnCQa.1Hd5PDya.rmKl.TlDGbSgzJq9m5RJqRHVUuSWVJu'
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 299.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    stock: 45,
    createdAt: new Date('2024-01-15').toISOString(),
    updatedAt: new Date('2024-01-15').toISOString()
  },
  {
    id: '2',
    name: 'Ergonomic Keyboard',
    description: 'Mechanical keyboard designed for comfort',
    price: 149.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    stock: 8,
    createdAt: new Date('2024-02-20').toISOString(),
    updatedAt: new Date('2024-02-20').toISOString()
  },
  {
    id: '3',
    name: 'Laptop Stand',
    description: 'Adjustable aluminum laptop stand',
    price: 59.99,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    stock: 120,
    createdAt: new Date('2024-03-10').toISOString(),
    updatedAt: new Date('2024-03-10').toISOString()
  },
  {
    id: '4',
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI and SD card reader',
    price: 79.99,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400',
    stock: 3,
    createdAt: new Date('2024-03-15').toISOString(),
    updatedAt: new Date('2024-03-15').toISOString()
  }
];

export const orders: Order[] = [
  {
    id: '1',
    userId: '2',
    userName: 'Regular User',
    userEmail: 'user@example.com',
    items: [
      {
        productId: '1',
        productName: 'Premium Headphones',
        quantity: 1,
        price: 299.99
      }
    ],
    total: 299.99,
    status: 'delivered',
    createdAt: new Date('2024-10-01').toISOString(),
    updatedAt: new Date('2024-10-05').toISOString()
  },
  {
    id: '2',
    userId: '2',
    userName: 'Regular User',
    userEmail: 'user@example.com',
    items: [
      {
        productId: '2',
        productName: 'Ergonomic Keyboard',
        quantity: 1,
        price: 149.99
      },
      {
        productId: '3',
        productName: 'Laptop Stand',
        quantity: 2,
        price: 59.99
      }
    ],
    total: 269.97,
    status: 'shipped',
    createdAt: new Date('2024-10-15').toISOString(),
    updatedAt: new Date('2024-10-18').toISOString()
  },
  {
    id: '3',
    userId: '2',
    userName: 'Regular User',
    userEmail: 'user@example.com',
    items: [
      {
        productId: '4',
        productName: 'USB-C Hub',
        quantity: 1,
        price: 79.99
      }
    ],
    total: 79.99,
    status: 'processing',
    createdAt: new Date('2024-10-20').toISOString(),
    updatedAt: new Date('2024-10-20').toISOString()
  },
  {
    id: '4',
    userId: '2',
    userName: 'Regular User',
    userEmail: 'user@example.com',
    items: [
      {
        productId: '1',
        productName: 'Premium Headphones',
        quantity: 2,
        price: 299.99
      }
    ],
    total: 599.98,
    status: 'pending',
    createdAt: new Date('2024-10-25').toISOString(),
    updatedAt: new Date('2024-10-25').toISOString()
  }
];
