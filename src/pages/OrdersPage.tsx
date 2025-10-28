import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Select,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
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

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Order['status']>('all');
  const [sort, setSort] = useState<'recent' | 'oldest' | 'total-desc' | 'total-asc'>('recent');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      setIsLoading(true);
      setError('');
      try {
        const response = await accountApi.getOrders();
        setOrders(response);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load orders');
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, []);

  useEffect(() => {
    let filtered = [...orders];

    if (statusFilter !== 'all') {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    if (search) {
      const lowerSearch = search.toLowerCase();
      filtered = filtered.filter((order) =>
        order.id.toLowerCase().includes(lowerSearch) ||
        order.items.some((item) => item.product.name.toLowerCase().includes(lowerSearch))
      );
    }

    switch (sort) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'total-desc':
        filtered.sort((a, b) => b.total - a.total);
        break;
      case 'total-asc':
        filtered.sort((a, b) => a.total - b.total);
        break;
      default:
        break;
    }

    setFilteredOrders(filtered);
  }, [orders, search, statusFilter, sort]);

  const totalOrders = useMemo(() => orders.length, [orders]);
  const totalSpent = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Order History</h1>
          <p className="text-neutral-600">
            View all your purchases, track status, and manage payment receipts.
          </p>
        </div>
        <div className="flex gap-3">
          <Card className="border border-brand-100 bg-brand-50 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-brand-600">Total Orders</p>
            <p className="text-2xl font-semibold text-brand-700">{totalOrders}</p>
          </Card>
          <Card className="border border-success-100 bg-success-50 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-success-600">Total Spent</p>
            <p className="text-2xl font-semibold text-success-700">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalSpent)}
            </p>
          </Card>
        </div>
      </div>

      {error && (
        <Alert variant="danger" dismissible onDismiss={() => setError('')}>
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Orders</CardTitle>
              <CardDescription>Filter by status or search for an order ID</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex w-full flex-col gap-4 sm:flex-row lg:w-auto">
              <Input
                placeholder="Search orders or items"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}>
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </Select>
            </div>
            <Select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
              <option value="recent">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="total-desc">Total: high to low</option>
              <option value="total-asc">Total: low to high</option>
            </Select>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-16 w-full" />
              ))}
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="rounded-lg border border-dashed border-neutral-200 p-8 text-center">
              <p className="text-lg font-semibold text-neutral-700">No orders found</p>
              <p className="text-neutral-500">Try adjusting your filters or search criteria</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead className="min-w-[140px]">Placed</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-neutral-50">
                      <TableCell className="font-medium text-neutral-900">{order.id}</TableCell>
                      <TableCell className="text-neutral-600">
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(order.createdAt))}
                      </TableCell>
                      <TableCell className="text-neutral-600">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''}
                      </TableCell>
                      <TableCell className="text-neutral-900">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.total)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={badgeVariants[order.status]}>{statusLabels[order.status]}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="link" size="sm" asChild>
                          <Link to={`/account/orders/${order.id}`}>View</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
