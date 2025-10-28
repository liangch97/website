import { Product } from '../types';

const CART_DELAY = 600;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const cartService = {
  async addToCart(product: Product, quantity: number) {
    if (!product.inStock || product.stock === 0) {
      throw new Error('This product is currently out of stock.');
    }

    if (product.stock && quantity > product.stock) {
      throw new Error('Requested quantity exceeds available stock.');
    }

    await delay(CART_DELAY + Math.random() * 400);

    if (Math.random() < 0.1) {
      throw new Error('Unable to add to cart at this time. Please try again.');
    }

    return { productId: product.id, quantity };
  },
};
