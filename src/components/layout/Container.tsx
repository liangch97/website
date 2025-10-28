import clsx from 'clsx';
import { HTMLAttributes } from 'react';
import styles from './Container.module.css';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
}

export const Container = ({ size = 'lg', className, children, ...props }: ContainerProps) => {
  return (
    <div className={clsx(styles.container, styles[size], className)} {...props}>
      {children}
    </div>
  );
};
