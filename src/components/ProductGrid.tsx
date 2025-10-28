import clsx from 'clsx';
import { ReactNode } from 'react';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  children: ReactNode;
  columns?: 'auto' | 2 | 3 | 4;
  className?: string;
}

export const ProductGrid = ({ children, columns = 'auto', className }: ProductGridProps) => {
  return (
    <div
      className={clsx(
        styles.grid,
        columns !== 'auto' && styles[`cols-${columns}`],
        className,
      )}
    >
      {children}
    </div>
  );
};
