import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/design-system';
import { Container } from '../components/layout';
import styles from './OrderSuccessPage.module.css';

interface OrderDetails {
  id: string;
  items: Array<{
    productId: string;
    product: {
      name: string;
      image: string;
      price: number;
    };
    quantity: number;
  }>;
  total: number;
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  createdAt: string;
}

export const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const order = location.state?.order as OrderDetails | undefined;

  useEffect(() => {
    if (!order) {
      navigate('/');
    }
  }, [order, navigate]);

  if (!order) {
    return null;
  }

  const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.content}>
          <div className={styles.successIcon}>✓</div>
          <h1 className={styles.title}>Order Confirmed!</h1>
          <p className={styles.subtitle}>
            Thank you for your purchase. We've received your order and will process it
            shortly.
          </p>

          <div className={styles.orderInfo}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Order Number</span>
              <span className={styles.infoValue}>{order.id}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Order Date</span>
              <span className={styles.infoValue}>{orderDate}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Total</span>
              <span className={styles.infoValue}>${order.total.toFixed(2)}</span>
            </div>
          </div>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Order Items</h2>
            <div className={styles.items}>
              {order.items.map((item) => (
                <div key={item.productId} className={styles.item}>
                  <div className={styles.itemImage}>
                    <img src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className={styles.itemDetails}>
                    <span className={styles.itemName}>{item.product.name}</span>
                    <span className={styles.itemQuantity}>Qty: {item.quantity}</span>
                  </div>
                  <div className={styles.itemPrice}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Shipping Address</h2>
            <div className={styles.address}>
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                {order.shippingAddress.postalCode}
              </p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Payment Method</h2>
            <p className={styles.paymentMethod}>
              {order.paymentMethod === 'card' && 'Credit Card'}
              {order.paymentMethod === 'paypal' && 'PayPal'}
              {order.paymentMethod === 'cash_on_delivery' && 'Cash on Delivery'}
            </p>
          </section>

          <div className={styles.nextSteps}>
            <h3 className={styles.nextStepsTitle}>What's next?</h3>
            <ul className={styles.stepsList}>
              <li>We'll send a confirmation email to your registered email address</li>
              <li>Your order will be processed and prepared for shipment</li>
              <li>You'll receive a tracking number once your order ships</li>
              <li>Expected delivery time is 3-5 business days</li>
            </ul>
          </div>

          <div className={styles.actions}>
            <Button onClick={() => navigate('/products')} size="lg">
              Continue Shopping
            </Button>
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              size="lg"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};
