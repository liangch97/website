import { useNavigate } from 'react-router-dom';
import { CategorySummary } from '../types';
import { Card } from './design-system';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  category: CategorySummary;
}

export const CategoryCard = ({ category }: CategoryCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/products?category=${category.id}`);
  };

  return (
    <Card interactive className={styles.card} onClick={handleClick}>
      <div className={styles.imageWrapper}>
        <img src={category.image} alt={category.name} className={styles.image} />
        <div
          className={styles.overlay}
          style={{ background: category.accentColor ? `${category.accentColor}33` : undefined }}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{category.name}</h3>
        <p className={styles.description}>{category.description}</p>
        <p className={styles.count}>{category.productCount} products</p>
      </div>
    </Card>
  );
};
