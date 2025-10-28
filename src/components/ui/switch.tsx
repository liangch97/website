import * as React from 'react';
import { cn } from '@/utils/cn';

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, checked = false, onChange, disabled, label, description, ...props }, ref) => {
    const switchId = React.useId();

    const handleClick = () => {
      if (disabled) return;
      onChange?.(!checked);
    };

    return (
      <div className="flex items-start gap-3">
        <button
          ref={ref}
          id={switchId}
          role="switch"
          aria-checked={checked}
          aria-label={label}
          disabled={disabled}
          onClick={handleClick}
          className={cn(
            'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out',
            checked ? 'bg-brand-600' : 'bg-neutral-300',
            disabled && 'cursor-not-allowed opacity-50',
            className
          )}
          {...props}
        >
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none inline-block h-5 w-5 translate-x-0 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
              checked ? 'translate-x-5' : 'translate-x-0'
            )}
          />
        </button>
        {(label || description) && (
          <span className="flex flex-col text-sm">
            {label && (
              <span className={cn('font-medium text-neutral-900', disabled && 'opacity-60')}>
                {label}
              </span>
            )}
            {description && (
              <span className="text-neutral-500">{description}</span>
            )}
          </span>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
