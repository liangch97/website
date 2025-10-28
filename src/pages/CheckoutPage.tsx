import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Alert, Button, Input, Spinner } from '../components/design-system';
import { Container } from '../components/layout';
import styles from './CheckoutPage.module.css';

interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

interface PaymentMethod {
  type: 'card' | 'paypal' | 'cash_on_delivery';
  cardNumber?: string;
  cardName?: string;
  expiryDate?: string;
  cvv?: string;
}

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>({
    type: 'card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const subtotal = cart.total;
  const estimatedTax = subtotal * 0.08;
  const estimatedShipping = subtotal > 50 ? 0 : 7.99;
  const total = subtotal + estimatedTax + estimatedShipping;

  const handleShippingChange = (field: keyof ShippingAddress, value: string) => {
    setShippingAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handlePaymentChange = (field: keyof PaymentMethod, value: string) => {
    setPaymentMethod((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    if (!shippingAddress.fullName || !shippingAddress.street || 
        !shippingAddress.city || !shippingAddress.state || 
        !shippingAddress.postalCode) {
      setError('Please fill in all shipping address fields');
      return false;
    }

    if (paymentMethod.type === 'card') {
      if (!paymentMethod.cardNumber || !paymentMethod.cardName || 
          !paymentMethod.expiryDate || !paymentMethod.cvv) {
        setError('Please fill in all payment details');
        return false;
      }
    }

    return true;
  };

  const handlePlaceOrder = async () => {
    setError(null);

    if (!validateForm()) {
      return;
    }

    setPlacing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (Math.random() < 0.1) {
        throw new Error('Payment failed. Please try again.');
      }

      const orderId = `ORD-${Date.now()}`;
      
      clearCart();
      navigate(`/order-success/${orderId}`, {
        state: {
          order: {
            id: orderId,
            items: cart.items,
            total,
            shippingAddress,
            paymentMethod: paymentMethod.type,
            createdAt: new Date().toISOString(),
          },
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className={styles.page}>
      <Container>
        <h1 className={styles.title}>Checkout</h1>

        <div className={styles.content}>
          <div className={styles.forms}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Shipping Address</h2>
              <div className={styles.formGrid}>
                <div className={styles.formField}>
                  <label htmlFor="fullName" className={styles.label}>
                    Full Name
                  </label>
                  <Input
                    id="fullName"
                    value={shippingAddress.fullName}
                    onChange={(e) =>
                      handleShippingChange('fullName', e.target.value)
                    }
                    placeholder="John Doe"
                    disabled={placing}
                  />
                </div>

                <div className={styles.formField}>
                  <label htmlFor="street" className={styles.label}>
                    Street Address
                  </label>
                  <Input
                    id="street"
                    value={shippingAddress.street}
                    onChange={(e) =>
                      handleShippingChange('street', e.target.value)
                    }
                    placeholder="123 Main St"
                    disabled={placing}
                  />
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formField}>
                    <label htmlFor="city" className={styles.label}>
                      City
                    </label>
                    <Input
                      id="city"
                      value={shippingAddress.city}
                      onChange={(e) =>
                        handleShippingChange('city', e.target.value)
                      }
                      placeholder="New York"
                      disabled={placing}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="state" className={styles.label}>
                      State
                    </label>
                    <Input
                      id="state"
                      value={shippingAddress.state}
                      onChange={(e) =>
                        handleShippingChange('state', e.target.value)
                      }
                      placeholder="NY"
                      disabled={placing}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formField}>
                    <label htmlFor="postalCode" className={styles.label}>
                      Postal Code
                    </label>
                    <Input
                      id="postalCode"
                      value={shippingAddress.postalCode}
                      onChange={(e) =>
                        handleShippingChange('postalCode', e.target.value)
                      }
                      placeholder="10001"
                      disabled={placing}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="country" className={styles.label}>
                      Country
                    </label>
                    <Input
                      id="country"
                      value={shippingAddress.country}
                      onChange={(e) =>
                        handleShippingChange('country', e.target.value)
                      }
                      disabled={placing}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Payment Method</h2>

              <div className={styles.paymentTabs}>
                <button
                  type="button"
                  className={`${styles.paymentTab} ${
                    paymentMethod.type === 'card' ? styles.activeTab : ''
                  }`}
                  onClick={() =>
                    setPaymentMethod((prev) => ({ ...prev, type: 'card' }))
                  }
                  disabled={placing}
                >
                  Credit Card
                </button>
                <button
                  type="button"
                  className={`${styles.paymentTab} ${
                    paymentMethod.type === 'paypal' ? styles.activeTab : ''
                  }`}
                  onClick={() =>
                    setPaymentMethod((prev) => ({ ...prev, type: 'paypal' }))
                  }
                  disabled={placing}
                >
                  PayPal
                </button>
                <button
                  type="button"
                  className={`${styles.paymentTab} ${
                    paymentMethod.type === 'cash_on_delivery' ? styles.activeTab : ''
                  }`}
                  onClick={() =>
                    setPaymentMethod((prev) => ({
                      ...prev,
                      type: 'cash_on_delivery',
                    }))
                  }
                  disabled={placing}
                >
                  Cash on Delivery
                </button>
              </div>

              {paymentMethod.type === 'card' && (
                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label htmlFor="cardNumber" className={styles.label}>
                      Card Number
                    </label>
                    <Input
                      id="cardNumber"
                      value={paymentMethod.cardNumber}
                      onChange={(e) =>
                        handlePaymentChange('cardNumber', e.target.value)
                      }
                      placeholder="1234 5678 9012 3456"
                      disabled={placing}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="cardName" className={styles.label}>
                      Cardholder Name
                    </label>
                    <Input
                      id="cardName"
                      value={paymentMethod.cardName}
                      onChange={(e) =>
                        handlePaymentChange('cardName', e.target.value)
                      }
                      placeholder="John Doe"
                      disabled={placing}
                    />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label htmlFor="expiryDate" className={styles.label}>
                        Expiry Date
                      </label>
                      <Input
                        id="expiryDate"
                        value={paymentMethod.expiryDate}
                        onChange={(e) =>
                          handlePaymentChange('expiryDate', e.target.value)
                        }
                        placeholder="MM/YY"
                        disabled={placing}
                      />
                    </div>

                    <div className={styles.formField}>
                      <label htmlFor="cvv" className={styles.label}>
                        CVV
                      </label>
                      <Input
                        id="cvv"
                        value={paymentMethod.cvv}
                        onChange={(e) =>
                          handlePaymentChange('cvv', e.target.value)
                        }
                        placeholder="123"
                        disabled={placing}
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod.type === 'paypal' && (
                <div className={styles.paymentInfo}>
                  <p>You will be redirected to PayPal to complete your payment.</p>
                </div>
              )}

              {paymentMethod.type === 'cash_on_delivery' && (
                <div className={styles.paymentInfo}>
                  <p>
                    Pay with cash when your order is delivered. Payment is collected by
                    the delivery partner at the time of delivery.
                  </p>
                </div>
              )}
            </section>

            {error && (
              <Alert
                variant="error"
                title="Checkout Error"
                description={error}
                action={
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setError(null)}
                  >
                    Dismiss
                  </Button>
                }
              />
            )}
          </div>

          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>

            <div className={styles.summaryItems}>
              {cart.items.map((item) => (
                <div key={item.productId} className={styles.summaryItem}>
                  <div className={styles.summaryItemImage}>
                    <img src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className={styles.summaryItemDetails}>
                    <span className={styles.summaryItemName}>
                      {item.product.name}
                    </span>
                    <span className={styles.summaryItemQuantity}>
                      Qty: {item.quantity}
                    </span>
                  </div>
                  <div className={styles.summaryItemPrice}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.summaryDivider} />

            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Tax</span>
              <span>${estimatedTax.toFixed(2)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>
                {estimatedShipping === 0 ? (
                  <span className={styles.freeShipping}>FREE</span>
                ) : (
                  `$${estimatedShipping.toFixed(2)}`
                )}
              </span>
            </div>

            <div className={styles.summaryDivider} />

            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Button
              onClick={handlePlaceOrder}
              disabled={placing}
              fullWidth
              size="lg"
            >
              {placing ? (
                <>
                  <Spinner size="sm" />
                  Placing Order...
                </>
              ) : (
                'Place Order'
              )}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};
