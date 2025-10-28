import { Card, Skeleton } from './design-system';
import styles from './ProductCardSkeleton.module.css';

export const ProductCardSkeleton = () => {
  return (
    <Card className={styles.card}>
      <Skeleton height="200px" className={styles.image} />
      <div className={styles.content}>
        <Skeleton width="70%" height="1.25rem" />
        <Skeleton width="40%" height="1rem" />
        <div className={styles.badges}>
          <Skeleton width="80px" height="1.25rem" rounded />
        </div>
      </div>
    </Card>
  );
};
