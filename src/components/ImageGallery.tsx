import { useState } from 'react';
import clsx from 'clsx';
import styles from './ImageGallery.module.css';

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export const ImageGallery = ({ images, alt }: ImageGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrapper}>
        <img
          src={images[selectedIndex]}
          alt={alt}
          className={styles.mainImage}
        />
      </div>

      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <button
              key={index}
              className={clsx(
                styles.thumbnail,
                index === selectedIndex && styles.thumbnailActive,
              )}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image ${index + 1}`}
            >
              <img src={image} alt={`${alt} - ${index + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
