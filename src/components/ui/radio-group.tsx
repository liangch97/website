import * as React from 'react';
import { cn } from '@/utils/cn';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  helperText?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      className,
      label,
      options,
      value,
      onChange,
      error,
      helperText,
      orientation = 'vertical',
      name,
      disabled,
      ...props
    },
    ref
  ) => {
    const groupId = React.useId();
    const hasError = Boolean(error);
    const errorId = `${groupId}-error`;
    const helperId = `${groupId}-helper`;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      onChange?.(event.target.value);
    };

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        {label && (
          <p className={cn('mb-2 text-sm font-medium text-neutral-900', disabled && 'opacity-50')}>
            {label}
          </p>
        )}
        <div
          role="radiogroup"
          aria-labelledby={label ? `${groupId}-label` : undefined}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={
            hasError ? errorId : helperText ? helperId : undefined
          }
          className={cn(
            'flex gap-3',
            orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
          )}
        >
          {options.map((option) => {
            const optionId = `${groupId}-${option.value}`;
            return (
              <label
                key={option.value}
                htmlFor={optionId}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-lg border border-neutral-200 p-3 shadow-sm transition',
                  'hover:border-brand-300 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-200',
                  value === option.value && 'border-brand-500 ring-brand-200',
                  disabled && 'cursor-not-allowed border-neutral-200 bg-neutral-50 opacity-70'
                )}
              >
                <input
                  id={optionId}
                  type="radio"
                  name={name || groupId}
                  value={option.value}
                  checked={value === option.value}
                  onChange={handleChange}
                  disabled={disabled}
                  className="mt-1 h-4 w-4 border-neutral-300 text-brand-600 focus:ring-brand-500"
                />
                <span>
                  <span className="block text-sm font-medium text-neutral-900">{option.label}</span>
                  {option.description ? (
                    <span className="mt-0.5 block text-sm text-neutral-500">
                      {option.description}
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
        {error && (
          <p id={errorId} className="mt-2 text-sm text-danger-600" role="alert">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={helperId} className="mt-2 text-sm text-neutral-600">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';
