import { useCallback, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ImageGallery } from '../components/ImageGallery';
import { ProductCard } from '../components/ProductCard';
import { QuantitySelector } from '../components/QuantitySelector';
import { Alert, Badge, Button, Spinner } from '../components/design-system';
import { Container } from '../components/layout';
import { useCart } from '../context/CartContext';
import { productService } from '../services/productService';
import { cartService } from '../services/cartService';
import { FetchState, Product } from '../types';
import styles from './ProductDetailPage.module.css';

const initialState = <T,>(): FetchState<T> => ({ data: null, loading: true, error: null });

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<FetchState<Product>>(initialState);
  const [relatedProducts, setRelatedProducts] = useState<FetchState<Product[]>>(initialState);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [lastAddedQuantity, setLastAddedQuantity] = useState<number | null>(null);
  const [cartError, setCartError] = useState<string | null>(null);

  const loadProduct = useCallback(async () => {
    if (!id) return;

    setProduct((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await productService.getProductById(id);
      setProduct({ data, loading: false, error: null });
    } catch (error) {
      setProduct({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Unable to load product.',
      });
    }
  }, [id]);

  const loadRelatedProducts = useCallback(async () => {
    if (!id) return;

    setRelatedProducts({ data: null, loading: true, error: null });
    try {
      const data = await productService.getRelatedProducts(id);
      setRelatedProducts({ data, loading: false, error: null });
    } catch (error) {
      setRelatedProducts({ data: null, loading: false, error: null });
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
    loadRelatedProducts();
  }, [loadProduct, loadRelatedProducts]);

  useEffect(() => {
    setQuantity(1);
    setAddedSuccess(false);
    setLastAddedQuantity(null);
    setCartError(null);
  }, [id]);

  const handleAddToCart = async () => {
    if (!product.data) return;

    setAddingToCart(true);
    setCartError(null);
    setAddedSuccess(false);

    try {
      await cartService.addToCart(product.data, quantity);
      addToCart(product.data, quantity);
      setAddedSuccess(true);
      setLastAddedQuantity(quantity);
      setQuantity(1);

      setTimeout(() => {
        setAddedSuccess(false);
        setLastAddedQuantity(null);
      }, 3000);
    } catch (error) {
      setCartError(error instanceof Error ? error.message : 'Failed to add to cart.');
    } finally {
      setAddingToCart(false);
    }
  };

  if (product.loading) {
    return (
      <div className={styles.page}>
        <Container>
          <div className={styles.loadingState}>
            <Spinner size="lg" />
            <p>Loading product details...</p>
          </div>
        </Container>
      </div>
    );
  }

  if (product.error || !product.data) {
    return (
      <div className={styles.page}>
        <Container>
          <Alert
            variant="error"
            title="Unable to load product"
            description={product.error || 'Product not found.'}
            action={
              <Button size="sm" variant="ghost" onClick={loadProduct}>
                Try again
              </Button>
            }
          />
          <Link to="/products" className={styles.backLink}>
            ← Back to catalog
          </Link>
        </Container>
      </div>
    );
  }

  const images = product.data.images && product.data.images.length > 0
    ? product.data.images
    : [product.data.image];

  const maxQuantity = product.data.stock ? Math.min(product.data.stock, 99) : 99;

  return (
    <div className={styles.page}>
      <Container>
        <Link to="/products" className={styles.breadcrumb}>
          ← Back to catalog
        </Link>

        <div className={styles.content}>
          <div className={styles.gallery}>
            <ImageGallery images={images} alt={product.data.name} />
          </div>

          <div className={styles.details}>
            <div className={styles.header}>
              <div>
                <h1 className={styles.title}>{product.data.name}</h1>
                <p className={styles.category}>{product.data.category}</p>
              </div>

              {product.data.badges && product.data.badges.length > 0 && (
                <div className={styles.badges}>
                  {product.data.badges.map((badge, index) => (
                    <Badge key={index} variant={badge === 'Best Seller' ? 'success' : 'default'}>
                      {badge}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className={styles.rating}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              <span className={styles.ratingValue}>
                {product.data.rating.toFixed(1)} ({product.data.ratingCount} reviews)
              </span>
            </div>

            <p className={styles.price}>${product.data.price.toFixed(2)}</p>

            <p className={styles.description}>{product.data.description}</p>

            {product.data.longDescription && (
              <p className={styles.longDescription}>{product.data.longDescription}</p>
            )}

            <div className={styles.stock}>
              {product.data.inStock ? (
                <>
                  <span className={styles.stockIcon}>✓</span>
                  <span className={styles.stockText}>
                    In Stock
                    {product.data.stock && ` - ${product.data.stock} available`}
                  </span>
                </>
              ) : (
                <>
                  <span className={styles.stockIconOut}>✕</span>
                  <span className={styles.stockTextOut}>Out of Stock</span>
                </>
              )}
            </div>

            {product.data.inStock && (
              <div className={styles.actions}>
                <QuantitySelector
                  value={quantity}
                  min={1}
                  max={maxQuantity}
                  onChange={setQuantity}
                  disabled={addingToCart}
                />

                <Button
                  onClick={handleAddToCart}
                  disabled={addingToCart || !product.data.inStock}
                  fullWidth
                >
                  {addingToCart ? (
                    <>
                      <Spinner size="sm" />
                      Adding to cart...
                    </>
                  ) : (
                    'Add to Cart'
                  )}
                </Button>
              </div>
            )}

            {addedSuccess && lastAddedQuantity && (
              <Alert
                variant="success"
                title="Added to cart!"
                description={`${lastAddedQuantity} ${lastAddedQuantity > 1 ? 'items' : 'item'} added successfully.`}
              />
            )}

            {cartError && (
              <Alert
                variant="error"
                title="Failed to add to cart"
                description={cartError}
                action={
                  <Button size="sm" variant="ghost" onClick={() => setCartError(null)}>
                    Dismiss
                  </Button>
                }
              />
            )}

            {product.data.specifications && (
              <div className={styles.specifications}>
                <h3 className={styles.specsTitle}>Specifications</h3>
                <dl className={styles.specsList}>
                  {Object.entries(product.data.specifications).map(([key, value]) => (
                    <div key={key} className={styles.specItem}>
                      <dt className={styles.specLabel}>{key}</dt>
                      <dd className={styles.specValue}>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className={styles.reviews}>
              <h3 className={styles.reviewsTitle}>Customer Reviews</h3>
              <p className={styles.reviewsPlaceholder}>
                Reviews feature coming soon. Check back for customer feedback and ratings.
              </p>
            </div>
          </div>
        </div>

        {relatedProducts.data && relatedProducts.data.length > 0 && (
          <section className={styles.relatedSection}>
            <h2 className={styles.relatedTitle}>You may also like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.data.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
};
