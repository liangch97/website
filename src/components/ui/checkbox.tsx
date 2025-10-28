import * as React from 'react';
import { cn } from '@/utils/cn';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, helperText, id, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;
    const hasError = Boolean(error);
    const errorId = `${checkboxId}-error`;
    const helperId = `${checkboxId}-helper`;

    return (
      <div className="flex flex-col">
        <div className="flex items-start">
          <div className="flex h-5 items-center">
            <input
              ref={ref}
              id={checkboxId}
              type="checkbox"
              disabled={disabled}
              className={cn(
                'h-4 w-4 cursor-pointer rounded border-neutral-300 transition-colors',
                'text-brand-600 focus:ring-2 focus:ring-brand-500 focus:ring-offset-0',
                'disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:opacity-50',
                hasError && 'border-danger-500 focus:ring-danger-500',
                className
              )}
              aria-invalid={hasError ? 'true' : undefined}
              aria-describedby={
                hasError ? errorId : helperText ? helperId : undefined
              }
              {...props}
            />
          </div>
          {label && (
            <div className="ml-2 text-sm">
              <label
                htmlFor={checkboxId}
                className={cn(
                  'cursor-pointer font-medium text-neutral-900',
                  disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                {label}
              </label>
            </div>
          )}
        </div>
        {error && (
          <p id={errorId} className="mt-1.5 text-sm text-danger-600" role="alert">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={helperId} className="mt-1.5 text-sm text-neutral-600">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
