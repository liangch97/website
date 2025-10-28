import clsx from 'clsx';
import { ReactNode } from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export const Badge = ({ children, variant = 'default' }: BadgeProps) => {
  return <span className={clsx(styles.badge, styles[variant])}>{children}</span>;
};
