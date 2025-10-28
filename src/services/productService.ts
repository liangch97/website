import { mockCategories, mockProducts } from '../data/mockData';
import { CategorySummary, Product, ProductCollection, ProductQuery } from '../types';

const NETWORK_DELAY = 500;
const DEFAULT_PAGE_SIZE = 12;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const calculateTotalPages = (total: number, pageSize: number) => Math.max(1, Math.ceil(total / pageSize));

const sortProducts = (products: Product[], sort?: ProductQuery['sort']) => {
  const items = [...products];

  switch (sort) {
    case 'price-low-high':
      return items.sort((a, b) => a.price - b.price);
    case 'price-high-low':
      return items.sort((a, b) => b.price - a.price);
    case 'newest':
      return items.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    case 'recommended':
    default:
      return items.sort((a, b) => b.rating - a.rating || b.popularity - a.popularity);
  }
};

const filterProducts = (products: Product[], query: ProductQuery) => {
  let filtered = [...products];

  if (query.category && query.category !== 'all') {
    filtered = filtered.filter((product) => product.category === query.category);
  }

  if (query.search) {
    const searchTerm = query.search.trim().toLowerCase();

    filtered = filtered.filter((product) => {
      return (
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
      );
    });
  }

  return filtered;
};

const simulateResponse = async <T>(payload: T, shouldError = false) => {
  await delay(NETWORK_DELAY + Math.random() * 300);

  if (shouldError) {
    throw new Error('Something went wrong while talking to the catalog service.');
  }

  return payload;
};

export const productService = {
  async getFeaturedCategories(): Promise<CategorySummary[]> {
    return simulateResponse(mockCategories.slice(0, 4));
  },

  async getFeaturedProducts(): Promise<Product[]> {
    const featured = mockProducts.filter((product) => product.featured);
    const highlighted = sortProducts(featured, 'recommended').slice(0, 6);

    return simulateResponse(highlighted);
  },

  async getCategories(): Promise<CategorySummary[]> {
    return simulateResponse(
      mockCategories.map((category) => ({
        ...category,
        productCount: mockProducts.filter((product) => product.category === category.id).length,
      })),
    );
  },

  async getProductById(id: string): Promise<Product> {
    const product = mockProducts.find((item) => item.id === id);

    if (!product) {
      throw new Error('Product not found.');
    }

    return simulateResponse(product);
  },

  async getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
    const product = mockProducts.find((item) => item.id === productId);

    if (!product) {
      return simulateResponse([]);
    }

    const related = mockProducts
      .filter((item) => item.category === product.category && item.id !== productId)
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, limit);

    return simulateResponse(related);
  },

  async getProducts(query: ProductQuery = {}): Promise<ProductCollection> {
    const pageSize = query.pageSize ?? DEFAULT_PAGE_SIZE;
    const page = query.page ?? 1;

    if (query.search && query.search.toLowerCase() === 'error') {
      return simulateResponse({ items: [], page, pageSize, total: 0 }, true);
    }

    const filtered = filterProducts(mockProducts, query);
    const sorted = sortProducts(filtered, query.sort ?? 'recommended');
    const total = sorted.length;
    const totalPages = calculateTotalPages(total, pageSize);
    const currentPage = Math.min(Math.max(page, 1), totalPages);
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const items = sorted.slice(start, end);

    return simulateResponse({ items, page: currentPage, pageSize, total });
  },
};
