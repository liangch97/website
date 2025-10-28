import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Badge, Button, Card } from './design-system';
import styles from './ProductListItem.module.css';

interface ProductListItemProps {
  product: Product;
}

export const ProductListItem = ({ product }: ProductListItemProps) => {
  return (
    <Card className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <div>
            <h3 className={styles.name}>{product.name}</h3>
            <p className={styles.description}>{product.description}</p>
          </div>

          <div className={styles.priceBlock}>
            <p className={styles.price}>${product.price.toFixed(2)}</p>
            <Link to={`/product/${product.id}`}>
              <Button size="sm" variant="secondary" disabled={!product.inStock}>
                {product.inStock ? 'View details' : 'Out of stock'}
              </Button>
            </Link>
          </div>
        </div>

        <div className={styles.meta}>
          <div className={styles.rating}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <span>
              {product.rating.toFixed(1)} ({product.ratingCount}) • {product.category}
            </span>
          </div>

          {product.badges && product.badges.length > 0 && (
            <div className={styles.badges}>
              {product.badges.map((badge, index) => (
                <Badge key={index} variant={badge.includes('Best') ? 'success' : 'default'}>
                  {badge}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
