import clsx from 'clsx';
import { ReactNode } from 'react';
import styles from './ToggleGroup.module.css';

type ToggleValue = string;

interface ToggleGroupProps<TValue extends ToggleValue> {
  value: TValue;
  onValueChange: (value: TValue) => void;
  options: Array<{
    value: TValue;
    icon?: ReactNode;
    label: string;
  }>;
  ariaLabel?: string;
}

export const ToggleGroup = <TValue extends ToggleValue>({
  value,
  onValueChange,
  options,
  ariaLabel,
}: ToggleGroupProps<TValue>) => {
  return (
    <div className={styles.toggleGroup} role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            type="button"
            key={option.value}
            onClick={() => onValueChange(option.value)}
            className={clsx(styles.option, isActive && styles.active)}
            aria-pressed={isActive}
          >
            {option.icon && <span className={styles.icon}>{option.icon}</span>}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};
