import clsx from 'clsx';
import { InputHTMLAttributes, ReactNode, forwardRef } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, fullWidth, icon, className, ...props }, ref) => {
    return (
      <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth)}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <input
          ref={ref}
          className={clsx(styles.input, error && styles.error, icon && styles.hasIcon, className)}
          {...props}
        />
      </div>
    );
  },
);

Input.displayName = 'Input';
