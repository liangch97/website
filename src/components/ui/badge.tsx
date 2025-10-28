import * as React from 'react';
import { cn } from '@/utils/cn';

const badgeVariants = {
  solid: 'bg-brand-100 text-brand-700',
  outline: 'border border-brand-200 text-brand-700',
  subtle: 'bg-brand-50 text-brand-800',
  success: 'bg-success-100 text-success-700',
  warning: 'bg-warning-100 text-warning-700',
  danger: 'bg-danger-100 text-danger-700',
  neutral: 'bg-neutral-100 text-neutral-700',
} as const;

export type BadgeVariant = keyof typeof badgeVariants;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'solid', leadingIcon, trailingIcon, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide',
          badgeVariants[variant],
          className
        )}
        {...props}
      >
        {leadingIcon ? <span className="flex h-4 w-4 items-center justify-center">{leadingIcon}</span> : null}
        <span>{children}</span>
        {trailingIcon ? (
          <span className="flex h-4 w-4 items-center justify-center">{trailingIcon}</span>
        ) : null}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
