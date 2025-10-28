import { Order, OrderStatusTimeline, Product, User } from '@/types';

const now = new Date();

const formatDate = (date: Date) => date.toISOString();

const sampleProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Midnight Comfort Sneakers',
    price: 129,
    image: 'https://images.unsplash.com/photo-1528701800489-20be3c6e6c5b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-2',
    name: 'Skyline Performance Hoodie',
    price: 98,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-3',
    name: 'Aurora Trail Backpack',
    price: 149,
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
  },
];

const statusTimeline = (statuses: OrderStatusTimeline['status'][]): OrderStatusTimeline[] => {
  return statuses.map((status, index) => ({
    status,
    timestamp: formatDate(new Date(now.getTime() - index * 24 * 60 * 60 * 1000)),
    note:
      status === 'delivered'
        ? 'Order delivered. Thank you for shopping with us!'
        : status === 'shipped'
        ? 'Order shipped via Standard Shipping.'
        : status === 'processing'
        ? 'Your items are being prepared.'
        : status === 'pending'
        ? 'We have received your order.'
        : undefined,
  }));
};

export const mockUser: User = {
  id: 'user-1',
  email: 'alex.taylor@example.com',
  name: 'Alex Taylor',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Market Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94105',
    country: 'United States',
  },
  createdAt: formatDate(new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000)),
};

export const mockOrders: Order[] = [
  {
    id: 'ORD-10891',
    userId: mockUser.id,
    items: [
      {
        id: 'item-1',
        product: sampleProducts[0],
        quantity: 1,
        price: 129,
      },
      {
        id: 'item-2',
        product: sampleProducts[1],
        quantity: 1,
        price: 98,
      },
    ],
    subtotal: 227,
    tax: 18.16,
    shipping: 0,
    total: 245.16,
    status: 'delivered',
    statusTimeline: statusTimeline(['delivered', 'shipped', 'processing', 'pending']),
    shippingAddress: {
      name: mockUser.name,
      street: '123 Market Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
      country: 'United States',
    },
    createdAt: formatDate(new Date(now.getTime() - 12 * 24 * 60 * 60 * 1000)),
    updatedAt: formatDate(new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000)),
  },
  {
    id: 'ORD-10892',
    userId: mockUser.id,
    items: [
      {
        id: 'item-3',
        product: sampleProducts[2],
        quantity: 1,
        price: 149,
      },
    ],
    subtotal: 149,
    tax: 12.19,
    shipping: 9.99,
    total: 171.18,
    status: 'shipped',
    statusTimeline: statusTimeline(['shipped', 'processing', 'pending']),
    shippingAddress: {
      name: mockUser.name,
      street: '123 Market Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
      country: 'United States',
    },
    createdAt: formatDate(new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)),
    updatedAt: formatDate(new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)),
  },
  {
    id: 'ORD-10893',
    userId: mockUser.id,
    items: [
      {
        id: 'item-4',
        product: sampleProducts[1],
        quantity: 2,
        price: 98,
      },
    ],
    subtotal: 196,
    tax: 15.68,
    shipping: 0,
    total: 211.68,
    status: 'processing',
    statusTimeline: statusTimeline(['processing', 'pending']),
    shippingAddress: {
      name: mockUser.name,
      street: '123 Market Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
      country: 'United States',
    },
    createdAt: formatDate(new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000)),
    updatedAt: formatDate(new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000)),
  },
  {
    id: 'ORD-10894',
    userId: mockUser.id,
    items: [
      {
        id: 'item-5',
        product: sampleProducts[0],
        quantity: 1,
        price: 129,
      },
    ],
    subtotal: 129,
    tax: 10.32,
    shipping: 0,
    total: 139.32,
    status: 'pending',
    statusTimeline: statusTimeline(['pending']),
    shippingAddress: {
      name: mockUser.name,
      street: '123 Market Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
      country: 'United States',
    },
    createdAt: formatDate(new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000)),
    updatedAt: formatDate(new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000)),
  },
];
