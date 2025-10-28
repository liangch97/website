import { mockOrders, mockUser } from '@/lib/mockData';
import { ChangePasswordData, Order, UpdateProfileData, User } from '@/types';

const simulateLatency = async (min = 200, max = 600) => {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
};

export const accountApi = {
  async getProfile(): Promise<User> {
    await simulateLatency();
    return mockUser;
  },

  async updateProfile(data: UpdateProfileData): Promise<User> {
    await simulateLatency();
    return {
      ...mockUser,
      name: data.name ?? mockUser.name,
      phone: data.phone ?? mockUser.phone,
      address: data.address ?? mockUser.address,
    };
  },

  async changePassword(data: ChangePasswordData): Promise<void> {
    await simulateLatency();
    if (data.currentPassword !== 'password') {
      throw new Error('Current password is incorrect');
    }
  },

  async getOrders(): Promise<Order[]> {
    await simulateLatency();
    return mockOrders;
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    await simulateLatency();
    return mockOrders.find((order) => order.id === orderId) ?? null;
  },
};
