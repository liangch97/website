import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CategoryCard } from '../components/CategoryCard';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ProductCardSkeleton';
import { ProductGrid } from '../components/ProductGrid';
import { Alert, Button, Spinner } from '../components/design-system';
import { Container } from '../components/layout';
import { productService } from '../services/productService';
import { CategorySummary, FetchState, Product } from '../types';
import styles from './HomePage.module.css';

const initialState = <T,>(): FetchState<T> => ({ data: null, loading: true, error: null });

export const HomePage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<FetchState<CategorySummary[]>>(initialState);
  const [products, setProducts] = useState<FetchState<Product[]>>(initialState);

  const loadCategories = useCallback(async () => {
    setCategories((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await productService.getFeaturedCategories();
      setCategories({ data, loading: false, error: null });
    } catch (error) {
      setCategories({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Unable to load categories.',
      });
    }
  }, []);

  const loadFeaturedProducts = useCallback(async () => {
    setProducts((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await productService.getFeaturedProducts();
      setProducts({ data, loading: false, error: null });
    } catch (error) {
      setProducts({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Unable to load featured products.',
      });
    }
  }, []);

  useEffect(() => {
    loadCategories();
    loadFeaturedProducts();
  }, [loadCategories, loadFeaturedProducts]);

  const handleRetry = () => {
    loadCategories();
    loadFeaturedProducts();
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Container>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Your curated marketplace</p>
            <h1 className={styles.heroTitle}>
              Discover products that
              <span className={styles.heroAccent}> elevate your every day.</span>
            </h1>
            <p className={styles.heroDescription}>
              Explore handpicked collections from trusted brands. Find exactly what you need with
              personalized recommendations and powerful filters.
            </p>
            <div className={styles.heroActions}>
              <Button size="lg" onClick={() => navigate('/products')}>
                Browse all products
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/products?category=electronics')}
              >
                Shop electronics
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Shop by category</h2>
            <p className={styles.sectionSubtitle}>
              Explore curated collections and find the perfect items for you.
            </p>
          </div>

          {categories.error && (
            <Alert
              variant="error"
              title="Unable to load categories"
              description={categories.error}
              action={
                <Button size="sm" variant="ghost" onClick={handleRetry}>
                  Try again
                </Button>
              }
            />
          )}

          {categories.loading && (
            <div className={styles.loading}>
              <Spinner size="lg" />
              <p>Loading categories…</p>
            </div>
          )}

          {categories.data && categories.data.length === 0 && !categories.loading && (
            <EmptyState
              title="Categories will appear here"
              description="Once categories are available, they will be showcased for easy discovery."
            />
          )}

          {categories.data && categories.data.length > 0 && (
            <ProductGrid columns={4}>
              {categories.data.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </ProductGrid>
          )}
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured this week</h2>
            <button
              type="button"
              className={styles.sectionLink}
              onClick={() => navigate('/products')}
            >
              View all products →
            </button>
          </div>

          {products.error && (
            <Alert
              variant="error"
              title="Unable to load featured products"
              description={products.error}
              action={
                <Button size="sm" variant="ghost" onClick={handleRetry}>
                  Try again
                </Button>
              }
            />
          )}

          {products.loading && (
            <ProductGrid>
              {Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </ProductGrid>
          )}

          {products.data && products.data.length === 0 && !products.loading && (
            <EmptyState
              title="No featured products yet"
              description="Check back soon to see our curated selection of top picks."
            />
          )}

          {products.data && products.data.length > 0 && (
            <ProductGrid>
              {products.data.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductGrid>
          )}
        </section>
      </Container>
    </div>
  );
};
