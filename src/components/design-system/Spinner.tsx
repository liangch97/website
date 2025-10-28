import styles from './Spinner.module.css';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Spinner = ({ size = 'md' }: SpinnerProps) => {
  const sizeMap = {
    sm: 20,
    md: 32,
    lg: 48,
  };

  return (
    <div className={styles.spinner} style={{ width: sizeMap[size], height: sizeMap[size] }}>
      <svg className={styles.svg} viewBox="0 0 50 50">
        <circle
          className={styles.circle}
          cx="25"
          cy="25"
          r="20"
          fill="none"
          strokeWidth="5"
        ></circle>
      </svg>
    </div>
  );
};
