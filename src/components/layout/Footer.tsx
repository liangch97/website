import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div>
          <p className={styles.brand}>Storefront</p>
          <p className={styles.caption}>Discover products curated for your everyday life.</p>
        </div>
        <div className={styles.links}>
          <a href="#">Privacy</a>
          <span>•</span>
          <a href="#">Terms</a>
          <span>•</span>
          <a href="#">Support</a>
        </div>
      </div>
    </footer>
  );
};
