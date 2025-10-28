import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CatalogFilters } from '../components/CatalogFilters';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ProductCardSkeleton';
import { ProductGrid } from '../components/ProductGrid';
import { ProductListItem } from '../components/ProductListItem';
import { Alert, Button, Pagination } from '../components/design-system';
import { Container } from '../components/layout';
import { productService } from '../services/productService';
import { CategorySummary, FetchState, ProductCollection, ProductSort } from '../types';
import styles from './CatalogPage.module.css';

const PAGE_SIZE = 12;
const sortOptions: ProductSort[] = ['recommended', 'price-low-high', 'price-high-low', 'newest'];

const initialState = <T,>(): FetchState<T> => ({ data: null, loading: true, error: null });

type ViewMode = 'grid' | 'list';

type QueryOverrides = {
  category?: string;
  search?: string;
  sort?: ProductSort;
  page?: number;
  view?: ViewMode;
};

export const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') ?? 'all';
  const initialSearch = searchParams.get('search') ?? '';
  const initialSortParam = searchParams.get('sort') as ProductSort | null;
  const initialSort = initialSortParam && sortOptions.includes(initialSortParam)
    ? initialSortParam
    : 'recommended';
  const initialPage = Math.max(1, Number(searchParams.get('page') ?? '1'));
  const initialView = (searchParams.get('view') as ViewMode) === 'list' ? 'list' : 'grid';

  const [category, setCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [appliedSearch, setAppliedSearch] = useState(initialSearch);
  const [sort, setSort] = useState<ProductSort>(initialSort);
  const [page, setPage] = useState(initialPage);
  const [view, setView] = useState<ViewMode>(initialView);

  const [categories, setCategories] = useState<FetchState<CategorySummary[]>>(initialState);
  const [products, setProducts] = useState<FetchState<ProductCollection>>(initialState);

  const buildSearchParams = useCallback(
    (overrides: QueryOverrides = {}) => {
      const params = new URLSearchParams();

      const nextCategory = overrides.category ?? category;
      const nextSearch = overrides.search ?? appliedSearch;
      const nextSort = overrides.sort ?? sort;
      const nextPage = overrides.page ?? page;
      const nextView = overrides.view ?? view;

      if (nextCategory && nextCategory !== 'all') {
        params.set('category', nextCategory);
      }

      if (nextSearch) {
        params.set('search', nextSearch);
      }

      if (nextSort !== 'recommended') {
        params.set('sort', nextSort);
      }

      if (nextPage > 1) {
        params.set('page', nextPage.toString());
      }

      if (nextView !== 'grid') {
        params.set('view', nextView);
      }

      setSearchParams(params, { replace: true });
    },
    [appliedSearch, category, page, setSearchParams, sort, view],
  );

  const loadCategories = useCallback(async () => {
    setCategories((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await productService.getCategories();
      setCategories({ data, loading: false, error: null });
    } catch (error) {
      setCategories({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Unable to load categories.',
      });
    }
  }, []);

  const loadProducts = useCallback(async () => {
    setProducts((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await productService.getProducts({
        page,
        pageSize: PAGE_SIZE,
        category: category === 'all' ? undefined : category,
        search: appliedSearch || undefined,
        sort,
      });

      setProducts({ data, loading: false, error: null });
    } catch (error) {
      setProducts({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Unable to load products. Please try again.',
      });
    }
  }, [appliedSearch, category, page, sort]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleSearch = (value: string) => {
    setAppliedSearch(value.trim());
    setPage(1);
    buildSearchParams({ search: value.trim(), page: 1 });
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setPage(1);
    buildSearchParams({ category: value, page: 1 });
  };

  const handleSortChange = (value: ProductSort) => {
    setSort(value);
    setPage(1);
    buildSearchParams({ sort: value, page: 1 });
  };

  const handleViewChange = (value: ViewMode) => {
    setView(value);
    buildSearchParams({ view: value });
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    buildSearchParams({ page: nextPage });
  };

  const handleClear = () => {
    setCategory('all');
    setSearchTerm('');
    setAppliedSearch('');
    setSort('recommended');
    setPage(1);
    setView('grid');
    buildSearchParams({ category: 'all', search: '', sort: 'recommended', page: 1, view: 'grid' });
  };

  const isDirty = useMemo(
    () => category !== 'all' || Boolean(appliedSearch) || sort !== 'recommended',
    [appliedSearch, category, sort],
  );

  const summaryText = useMemo(() => {
    if (!products.data) {
      return '';
    }

    const { page: currentPage, pageSize, total } = products.data;

    if (total === 0) {
      return 'No products found';
    }

    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(total, currentPage * pageSize);
    const categoryLabel = category === 'all' ? 'all products' : `“${category}”`;
    const searchLabel = appliedSearch ? ` matching “${appliedSearch}”` : '';

    return `Showing ${start}-${end} of ${total} results in ${categoryLabel}${searchLabel}.`;
  }, [appliedSearch, category, products.data]);

  return (
    <div className={styles.page}>
      <Container>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Catalog</p>
            <h1 className={styles.title}>Discover our collection</h1>
            <p className={styles.subtitle}>
              Use the filters below to narrow down your search by category, price, and availability.
            </p>
          </div>
        </header>

        <CatalogFilters
          categories={categories.data ?? []}
          selectedCategory={category}
          searchTerm={searchTerm}
          sort={sort}
          view={view}
          categoriesLoading={categories.loading}
          onSearchTermChange={setSearchTerm}
          onSearch={handleSearch}
          onCategoryChange={handleCategoryChange}
          onSortChange={handleSortChange}
          onViewChange={handleViewChange}
          onClearFilters={handleClear}
          isDirty={isDirty}
        />

        {categories.error && (
          <Alert
            variant="warning"
            title="Unable to load categories"
            description={categories.error}
            action={
              <Button size="sm" variant="ghost" onClick={loadCategories}>
                Try again
              </Button>
            }
          />
        )}

        {products.error && (
          <Alert
            variant="error"
            title="Unable to load products"
            description={products.error}
            action={
              <Button size="sm" variant="ghost" onClick={loadProducts}>
                Try again
              </Button>
            }
          />
        )}

        <section className={styles.results}>
          {products.loading && (
            <ProductGrid className={styles.grid}>
              {Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </ProductGrid>
          )}

          {!products.loading && products.data?.items.length === 0 && !products.error && (
            <EmptyState
              title="No results found"
              description="Try adjusting your search or filters to find what you're looking for."
              action={{ label: 'Reset filters', onClick: handleClear }}
            />
          )}

          {!products.loading && products.data && products.data.items.length > 0 && (
            <>
              <div className={styles.summary}>{summaryText}</div>

              {view === 'grid' ? (
                <ProductGrid className={styles.grid}>
                  {products.data.items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </ProductGrid>
              ) : (
                <div className={styles.list}>
                  {products.data.items.map((product) => (
                    <ProductListItem key={product.id} product={product} />
                  ))}
                </div>
              )}

              <Pagination
                currentPage={products.data.page}
                pageSize={products.data.pageSize}
                totalItems={products.data.total}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      </Container>
    </div>
  );
};
