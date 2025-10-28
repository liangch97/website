import clsx from 'clsx';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

const getPages = (current: number, totalPages: number) => {
  const pages: (number | 'ellipsis')[] = [];
  const delta = 2;

  for (let i = Math.max(2, current - delta); i <= Math.min(totalPages - 1, current + delta); i += 1) {
    pages.push(i);
  }

  if (current - delta > 2) {
    pages.unshift('ellipsis');
  }

  if (current + delta < totalPages - 1) {
    pages.push('ellipsis');
  }

  return [1, ...pages, totalPages];
};

export const Pagination = ({ currentPage, pageSize, totalItems, onPageChange }: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  if (totalPages <= 1) {
    return null;
  }

  const pages = getPages(currentPage, totalPages);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        className={clsx(styles.navButton)}
        aria-label="Previous page"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
      >
        ←
      </button>

      <ul className={styles.pageList}>
        {pages.map((page, index) => {
          if (page === 'ellipsis') {
            return (
              <li key={`ellipsis-${index}`} className={styles.ellipsis}>
                …
              </li>
            );
          }

          return (
            <li key={page}>
              <button
                className={clsx(styles.pageButton, page === currentPage && styles.active)}
                aria-current={page === currentPage ? 'page' : undefined}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            </li>
          );
        })}
      </ul>

      <button
        className={clsx(styles.navButton)}
        aria-label="Next page"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        →
      </button>
    </nav>
  );
};
