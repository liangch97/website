import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Skeleton,
} from '@/components/ui';
import { accountApi } from '@/lib/api/account';
import { Order } from '@/types';

const statusLabels: Record<Order['status'], string> = {
  pending: 'Pending',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const badgeVariants: Record<Order['status'], 'neutral' | 'warning' | 'success' | 'danger'> = {
  pending: 'warning',
  processing: 'neutral',
  shipped: 'neutral',
  delivered: 'success',
  cancelled: 'danger',
};

const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateString));
};

export default function OrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrder = async () => {
      if (!orderId) {
        setError('Order ID is required');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        const response = await accountApi.getOrderById(orderId);
        if (!response) {
          setError('Order not found');
        } else {
          setOrder(response);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load order');
      } finally {
        setIsLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  const breadcrumbItems = [
    { label: 'Account', href: '/account' },
    { label: 'Orders', href: '/account/orders' },
    { label: orderId || '...', current: true },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-6 w-96" />
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Skeleton className="h-96" />
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="space-y-6">
        <Breadcrumb items={breadcrumbItems} />
        <Alert variant="danger">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error || 'Order not found'}</AlertDescription>
        </Alert>
        <Button asChild>
          <Link to="/account/orders">Back to Orders</Link>
        </Button>
      </div>
    );
  }

  const sortedTimeline = [...order.statusTimeline].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="space-y-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Order {order.id}</h1>
          <p className="text-neutral-600">
            Placed on {new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(order.createdAt))}
          </p>
        </div>
        <Badge variant={badgeVariants[order.status]} className="h-fit text-base">
          {statusLabels[order.status]}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
              <CardDescription>Review what was in this order</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-lg border border-neutral-200 p-4">
                  {item.product.image && (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-20 flex-shrink-0 rounded-md border border-neutral-200 object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-neutral-900">{item.product.name}</h3>
                      <p className="text-sm text-neutral-600">Quantity: {item.quantity}</p>
                    </div>
                    <p className="mt-2 text-lg font-semibold text-neutral-900">
                      {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent>
              <address className="not-italic text-neutral-700">
                <p className="font-semibold text-neutral-900">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.street}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                </p>
                <p>{order.shippingAddress.country}</p>
              </address>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-neutral-700">
                <span>Subtotal</span>
                <span>
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-700">
                <span>Shipping</span>
                <span>
                  {order.shipping === 0
                    ? 'Free'
                    : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-700">
                <span>Tax</span>
                <span>
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.tax)}
                </span>
              </div>
              <div className="border-t border-neutral-200 pt-4">
                <div className="flex items-center justify-between text-lg font-semibold text-neutral-900">
                  <span>Total</span>
                  <span>
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.total)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status Timeline</CardTitle>
              <CardDescription>Track your order progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sortedTimeline.map((entry, index) => (
                  <div key={`${entry.status}-${entry.timestamp}`} className="relative">
                    {index !== sortedTimeline.length - 1 && (
                      <div className="absolute left-2 top-6 h-full w-0.5 bg-neutral-200" />
                    )}
                    <div className="flex gap-3">
                      <div className="relative z-10 mt-0.5 h-4 w-4 flex-shrink-0 rounded-full border-2 border-brand-500 bg-white" />
                      <div className="flex-1 pb-6">
                        <p className="font-semibold text-neutral-900">{statusLabels[entry.status]}</p>
                        <p className="text-sm text-neutral-600">{formatDate(entry.timestamp)}</p>
                        {entry.note && <p className="mt-1 text-sm text-neutral-600">{entry.note}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full" asChild>
            <Link to="/account/orders">Back to All Orders</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
