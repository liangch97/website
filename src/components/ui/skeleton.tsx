import * as React from 'react';
import { cn } from '@/utils/cn';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'rounded' | 'circle' | 'text';
  shimmer?: boolean;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'rounded', shimmer = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden bg-neutral-200',
          variant === 'rounded' && 'rounded-lg',
          variant === 'circle' && 'rounded-full',
          variant === 'text' && 'rounded-md h-3',
          className
        )}
        {...props}
      >
        {shimmer ? (
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent animate-[shimmer_1.5s_infinite]" />
        ) : null}
      </div>
    );
  }
);

Skeleton.displayName = 'Skeleton';
