import clsx from 'clsx';
import { HTMLAttributes, ReactNode, forwardRef } from 'react';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ interactive, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(styles.card, interactive && styles.interactive, className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';
