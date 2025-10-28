export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  ratingCount: number;
  inStock: boolean;
  badges?: string[];
  featured?: boolean;
  createdAt: string;
  popularity: number;
}

export interface CategorySummary {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  accentColor?: string;
}

export type ProductSort = 'recommended' | 'price-low-high' | 'price-high-low' | 'newest';

export interface ProductQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  sort?: ProductSort;
}

export interface ProductCollection {
  items: Product[];
  page: number;
  pageSize: number;
  total: number;
}

export interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
