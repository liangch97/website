import clsx from 'clsx';
import styles from './Skeleton.module.css';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  rounded?: boolean;
}

export const Skeleton = ({ width = '100%', height = '1rem', className, rounded }: SkeletonProps) => {
  return (
    <div
      className={clsx(styles.skeleton, rounded && styles.rounded, className)}
      style={{ width, height }}
    />
  );
};
