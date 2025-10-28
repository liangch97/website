import { FormEvent } from 'react';
import { CategorySummary, ProductSort } from '../types';
import { Button, Input, Select, ToggleGroup } from './design-system';
import styles from './CatalogFilters.module.css';

interface CatalogFiltersProps {
  categories: CategorySummary[];
  selectedCategory: string;
  searchTerm: string;
  sort: ProductSort;
  view: 'grid' | 'list';
  categoriesLoading?: boolean;
  onSearchTermChange: (value: string) => void;
  onSearch: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
  onViewChange: (value: 'grid' | 'list') => void;
  onClearFilters: () => void;
  isDirty: boolean;
}

export const CatalogFilters = ({
  categories,
  selectedCategory,
  searchTerm,
  sort,
  view,
  categoriesLoading,
  onSearchTermChange,
  onSearch,
  onCategoryChange,
  onSortChange,
  onViewChange,
  onClearFilters,
  isDirty,
}: CatalogFiltersProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form className={styles.filters} onSubmit={handleSubmit}>
      <div className={styles.primaryRow}>
        <Input
          placeholder="Search products…"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          fullWidth
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 21L17 17M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />

        <Select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          aria-label="Filter by category"
          disabled={categoriesLoading}
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </Select>

        <Select value={sort} onChange={(event) => onSortChange(event.target.value as ProductSort)}>
          <option value="recommended">Recommended</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="newest">Newest arrivals</option>
        </Select>

        <ToggleGroup
          ariaLabel="Toggle view"
          value={view}
          onValueChange={onViewChange}
          options={[
            {
              value: 'grid',
              label: 'Grid',
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 4H10V10H4V4Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 4H20V10H14V4Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4 14H10V20H4V14Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 14H20V20H14V14Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
            {
              value: 'list',
              label: 'List',
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 6H20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9 12H20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9 18H20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 6H4.01"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 12H4.01"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 18H4.01"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ),
            },
          ]}
        />
      </div>

      <div className={styles.secondaryRow}>
        <Button type="submit" variant="primary">
          Search
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={!isDirty}
          onClick={onClearFilters}
        >
          Reset filters
        </Button>
      </div>
    </form>
  );
};
