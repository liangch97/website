import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Badge, Card } from './design-system';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link to={`/product/${product.id}`} className={styles.link}>
      <Card interactive className={styles.card}>
        <div className={styles.imageWrapper}>
          <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
          {!product.inStock && (
            <div className={styles.outOfStock}>
              <span>Out of Stock</span>
            </div>
          )}
        </div>

        <div className={styles.content}>
          <div className={styles.header}>
            <h3 className={styles.name}>{product.name}</h3>
            <p className={styles.price}>${product.price.toFixed(2)}</p>
          </div>

          <div className={styles.meta}>
            <div className={styles.rating}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              <span className={styles.ratingValue}>
                {product.rating.toFixed(1)} ({product.ratingCount})
              </span>
            </div>
          </div>

          {product.badges && product.badges.length > 0 && (
            <div className={styles.badges}>
              {product.badges.map((badge, index) => (
                <Badge key={index} variant={badge === 'Best Seller' ? 'success' : 'default'}>
                  {badge}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
};
