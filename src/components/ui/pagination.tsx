import * as React from 'react';
import { cn } from '@/utils/cn';

export interface PaginationProps {
  page: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showSummary?: boolean;
  className?: string;
}

const range = (start: number, end: number) => {
  const length = end - start + 1;
  return Array.from({ length }, (_, index) => index + start);
};

const DOTS = '…';

export const Pagination: React.FC<PaginationProps> = ({
  page,
  total,
  pageSize,
  onPageChange,
  siblingCount = 1,
  showSummary = true,
  className,
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const paginationRange = React.useMemo(() => {
    const totalPageNumbers = siblingCount * 2 + 5;

    if (totalPageNumbers >= totalPages) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(page - siblingCount, 1);
    const rightSiblingIndex = Math.min(page + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

    const firstPageIndex = 1;
    const lastPageIndex = totalPages;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      return [...range(1, leftItemCount), DOTS, totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      return [firstPageIndex, DOTS, ...range(totalPages - rightItemCount + 1, totalPages)];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      return [firstPageIndex, DOTS, ...range(leftSiblingIndex, rightSiblingIndex), DOTS, lastPageIndex];
    }

    return range(1, totalPages);
  }, [page, siblingCount, totalPages]);

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;
    onPageChange(nextPage);
  };

  return (
    <div className={cn('flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between', className)}>
      {showSummary && (
        <span className="text-sm text-neutral-600">
          Showing <span className="font-semibold text-neutral-900">{Math.min((page - 1) * pageSize + 1, total)}</span>
          {' '}
          to{' '}
          <span className="font-semibold text-neutral-900">{Math.min(page * pageSize, total)}</span> of{' '}
          <span className="font-semibold text-neutral-900">{total}</span> results
        </span>
      )}
      <nav aria-label="Pagination" className="flex items-center justify-end gap-1">
        <PaginationButton
          aria-label="Go to previous page"
          disabled={page === 1}
          onClick={() => handlePageChange(page - 1)}
        >
          <span aria-hidden>&larr;</span>
        </PaginationButton>
        {paginationRange.map((pageNumber, index) => {
          if (pageNumber === DOTS) {
            return (
              <span key={`dots-${index}`} className="px-3 py-2 text-sm text-neutral-500">
                {DOTS}
              </span>
            );
          }

          return (
            <PaginationButton
              key={pageNumber}
              aria-label={`Go to page ${pageNumber}`}
              aria-current={pageNumber === page ? 'page' : undefined}
              active={pageNumber === page}
              onClick={() => handlePageChange(Number(pageNumber))}
            >
              {pageNumber}
            </PaginationButton>
          );
        })}
        <PaginationButton
          aria-label="Go to next page"
          disabled={page === totalPages}
          onClick={() => handlePageChange(page + 1)}
        >
          <span aria-hidden>&rarr;</span>
        </PaginationButton>
      </nav>
    </div>
  );
};

interface PaginationButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

const PaginationButton = React.forwardRef<HTMLButtonElement, PaginationButtonProps>(
  ({ active = false, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-md border border-transparent px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
          active
            ? 'bg-brand-600 text-white hover:bg-brand-500'
            : 'bg-white text-neutral-700 hover:bg-neutral-100',
          'disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-400',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

PaginationButton.displayName = 'PaginationButton';
