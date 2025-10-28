import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { QuantitySelector } from '../components/QuantitySelector';
import { Alert, Button } from '../components/design-system';
import { Container } from '../components/layout';
import styles from './CartPage.module.css';

export const CartPage = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart } = useCart();

  const subtotal = cart.total;
  const estimatedTax = subtotal * 0.08;
  const estimatedShipping = subtotal > 50 ? 0 : 7.99;
  const total = subtotal + estimatedTax + estimatedShipping;

  const handleRemove = (productId: string) => {
    removeFromCart(productId);
  };

  const handleQuantityChange = (productId: string, quantity: number) => {
    updateQuantity(productId, quantity);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cart.items.length === 0) {
    return (
      <div className={styles.page}>
        <Container>
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🛒</div>
            <h1 className={styles.emptyTitle}>Your cart is empty</h1>
            <p className={styles.emptyDescription}>
              Add items to your cart to get started with your purchase.
            </p>
            <Button onClick={() => navigate('/products')}>
              Browse products
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.header}>
          <h1 className={styles.title}>Shopping Cart</h1>
          <p className={styles.itemCount}>
            {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.items}>
            {cart.items.map((item) => (
              <div key={item.productId} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <img src={item.product.image} alt={item.product.name} />
                </div>

                <div className={styles.itemDetails}>
                  <Link
                    to={`/product/${item.productId}`}
                    className={styles.itemName}
                  >
                    {item.product.name}
                  </Link>
                  <p className={styles.itemCategory}>{item.product.category}</p>
                  <p className={styles.itemPrice}>
                    ${item.product.price.toFixed(2)} each
                  </p>

                  {item.product.stock && item.quantity > item.product.stock && (
                    <Alert
                      variant="warning"
                      title="Limited stock"
                      description={`Only ${item.product.stock} available`}
                    />
                  )}
                </div>

                <div className={styles.itemActions}>
                  <QuantitySelector
                    value={item.quantity}
                    min={1}
                    max={item.product.stock || 99}
                    onChange={(quantity) =>
                      handleQuantityChange(item.productId, quantity)
                    }
                  />
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => handleRemove(item.productId)}
                  >
                    Remove
                  </button>
                </div>

                <div className={styles.itemTotal}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>

            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Estimated Tax (8%)</span>
              <span>${estimatedTax.toFixed(2)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Estimated Shipping</span>
              <span>
                {estimatedShipping === 0 ? (
                  <span className={styles.freeShipping}>FREE</span>
                ) : (
                  `$${estimatedShipping.toFixed(2)}`
                )}
              </span>
            </div>

            {estimatedShipping > 0 && (
              <p className={styles.shippingNote}>
                Free shipping on orders over $50
              </p>
            )}

            <div className={styles.summaryDivider} />

            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Button onClick={handleCheckout} fullWidth size="lg">
              Proceed to Checkout
            </Button>

            <Link to="/products" className={styles.continueShopping}>
              Continue shopping
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};
