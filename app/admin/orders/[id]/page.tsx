'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Order } from '@/lib/types';
import { orderStatusSchema } from '@/lib/utils/validation';

const statusOptions = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const;

type OrderStatus = (typeof statusOptions)[number];

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>('pending');

  useEffect(() => {
    const fetchOrder = async () => {
      if (!params?.id) return;

      try {
        const response = await fetch(`/api/orders/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setOrder(data);
          setSelectedStatus(data.status);
        } else if (response.status === 404) {
          router.push('/admin/orders');
        }
      } catch (error) {
        console.error('Failed to fetch order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [params?.id, router]);

  const handleStatusUpdate = async () => {
    if (!order) return;

    const validation = orderStatusSchema.safeParse({ status: selectedStatus });
    if (!validation.success) {
      alert('Invalid status selected');
      return;
    }

    setUpdating(true);
    try {
      const response = await fetch(`/api/orders/${order.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: selectedStatus })
      });

      if (!response.ok) {
        throw new Error('Failed to update status');
      }

      const updatedOrder = await response.json();
      setOrder(updatedOrder);
      alert('Order status updated');
    } catch (error) {
      console.error('Failed to update order status:', error);
      alert('Failed to update order status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading order...</div>;
  }

  if (!order) {
    return <div className="text-center py-8 text-red-600">Order not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Order #{order.id}</h2>
          <p className="mt-1 text-sm text-gray-600">
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <button
          onClick={() => router.push('/admin/orders')}
          className="px-4 py-2 rounded-md border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Back to Orders
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900">Customer Details</h3>
            <dl className="mt-4 space-y-3 text-sm text-gray-600">
              <div>
                <dt className="font-medium text-gray-900">Name</dt>
                <dd>{order.userName}</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-900">Email</dt>
                <dd>{order.userEmail}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
            <dl className="mt-4 space-y-3 text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <dt className="font-medium text-gray-900">Order Total</dt>
                <dd className="font-semibold text-gray-900">${order.total.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-medium text-gray-900">Status</dt>
                <dd className="capitalize">{order.status}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-medium text-gray-900">Last Updated</dt>
                <dd>{new Date(order.updatedAt).toLocaleString()}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900">Update Status</h3>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                  Order Status
                </label>
                <select
                  id="status"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as OrderStatus)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleStatusUpdate}
                disabled={updating || selectedStatus === order.status}
                className="px-4 py-2 rounded-md bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900">Items</h3>
            <div className="mt-4 space-y-4">
              {order.items.map((item) => (
                <div key={`${item.productId}-${item.price}`} className="flex justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.productName}</p>
                    <p className="text-xs text-gray-500">
                      {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    ${(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
