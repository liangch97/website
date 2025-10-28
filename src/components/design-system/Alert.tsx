import clsx from 'clsx';
import { ReactNode } from 'react';
import styles from './Alert.module.css';

interface AlertProps {
  title?: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  action?: ReactNode;
}

const variantIcons: Record<NonNullable<AlertProps['variant']>, ReactNode> = {
  info: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47713 2 1.99998 6.47715 1.99998 12C1.99998 17.5228 6.47713 22 12 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 8V13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.9945 16H12.0035"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  success: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47713 2 1.99998 6.47715 1.99998 12C1.99998 17.5228 6.47713 22 12 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 12.5L11 15L16 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  warning: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 9V12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.9945 16H12.0035"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.289 3.85999L2.81904 17.01C2.65904 17.289 2.57305 17.609 2.57005 17.936C2.56605 18.262 2.64505 18.584 2.79905 18.866C2.95305 19.147 3.17504 19.378 3.44404 19.532C3.71304 19.687 4.01805 19.76 4.32605 19.743H19.672C19.9801 19.76 20.2851 19.687 20.5541 19.532C20.8231 19.378 21.0451 19.147 21.1991 18.866C21.3531 18.585 21.4321 18.262 21.4281 17.935C21.4251 17.609 21.3391 17.288 21.1791 17.009L13.709 3.85999C13.545 3.58799 13.319 3.36799 13.049 3.22399C12.78 3.07999 12.477 3.01899 12.174 3.04899C11.872 3.07899 11.584 3.19999 11.345 3.39699C11.107 3.59399 10.929 3.85899 10.83 4.15999"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  error: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 22C17.5229 22 22 17.5229 22 12C22 6.47715 17.5229 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5229 6.47715 22 12 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 9L9 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 9L15 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const variantClassName: Record<NonNullable<AlertProps['variant']>, string> = {
  info: styles.info,
  success: styles.success,
  warning: styles.warning,
  error: styles.error,
};

export const Alert = ({ title, description, variant = 'info', action }: AlertProps) => {
  return (
    <div className={clsx(styles.alert, variantClassName[variant])} role="alert">
      <div className={styles.icon}>{variantIcons[variant]}</div>
      <div className={styles.content}>
        {title && <p className={styles.title}>{title}</p>}
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
};
