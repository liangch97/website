import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/utils/cn';

const buttonVariants = {
  solid: {
    base: 'inline-flex items-center justify-center font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    color: 'bg-brand-600 text-white hover:bg-brand-500 focus-visible:outline-brand-500 disabled:bg-brand-300 disabled:text-white',
  },
  subtle: {
    base: 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    color: 'bg-brand-50 text-brand-700 hover:bg-brand-100 focus-visible:outline-brand-500 disabled:bg-brand-50 disabled:text-brand-200',
  },
  outline: {
    base: 'inline-flex items-center justify-center font-semibold transition-colors border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    color: 'border-brand-200 text-brand-700 hover:bg-brand-50 focus-visible:outline-brand-500 disabled:text-neutral-300 disabled:border-neutral-200 disabled:bg-transparent',
  },
  ghost: {
    base: 'inline-flex items-center justify-center font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    color: 'text-brand-700 hover:bg-brand-50 focus-visible:outline-brand-500 disabled:text-neutral-300 disabled:bg-transparent',
  },
  destructive: {
    base: 'inline-flex items-center justify-center font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    color: 'bg-danger-600 text-white hover:bg-danger-500 focus-visible:outline-danger-500 disabled:bg-danger-300 disabled:text-white',
  },
  link: {
    base: 'inline-flex items-center justify-center font-semibold underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    color: 'text-brand-600 hover:text-brand-700 hover:underline focus-visible:outline-brand-500 disabled:text-neutral-300',
  },
} as const;

const buttonSizes = {
  sm: 'h-9 px-3 rounded-md text-sm gap-1',
  md: 'h-10 px-4 rounded-lg text-sm gap-2',
  lg: 'h-12 px-6 rounded-lg text-base gap-3',
  xl: 'h-14 px-8 rounded-xl text-base gap-3',
  icon: 'h-10 w-10 rounded-lg text-base',
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  loading?: boolean;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'solid',
      size = 'md',
      leadingIcon,
      trailingIcon,
      disabled,
      loading,
      children,
      asChild = false,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const Component = asChild ? Slot : 'button';

    return (
      <Component
        ref={ref}
        className={cn(
          buttonVariants[variant].base,
          buttonVariants[variant].color,
          buttonSizes[size],
          isDisabled && 'cursor-not-allowed opacity-70',
          className
        )}
        type={asChild ? undefined : type}
        disabled={asChild ? undefined : isDisabled}
        aria-busy={loading ? 'true' : undefined}
        {...props}
      >
        {loading && (
          <span
            className="inline-flex h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-white"
            aria-hidden="true"
          />
        )}
        {!loading && leadingIcon ? <span className="flex-shrink-0">{leadingIcon}</span> : null}
        <span>{children}</span>
        {trailingIcon ? <span className="flex-shrink-0">{trailingIcon}</span> : null}
      </Component>
    );
  }
);

Button.displayName = 'Button';
