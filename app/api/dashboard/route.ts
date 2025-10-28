import { NextResponse } from 'next/server';
import { orders, products } from '@/lib/utils/data';
import { DashboardMetrics } from '@/lib/types';

export async function GET() {
  try {
    const totalSales = orders
      .filter((o) => o.status === 'delivered')
      .reduce((sum, order) => sum + order.total, 0);

    const ordersByStatus = {
      pending: orders.filter((o) => o.status === 'pending').length,
      processing: orders.filter((o) => o.status === 'processing').length,
      shipped: orders.filter((o) => o.status === 'shipped').length,
      delivered: orders.filter((o) => o.status === 'delivered').length,
      cancelled: orders.filter((o) => o.status === 'cancelled').length
    };

    const inventoryAlerts = products
      .filter((p) => p.stock < 10)
      .map((p) => ({
        productId: p.id,
        productName: p.name,
        currentStock: p.stock
      }));

    const recentOrders = [...orders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    const metrics: DashboardMetrics = {
      totalSales,
      ordersByStatus,
      inventoryAlerts,
      recentOrders
    };

    return NextResponse.json(metrics);
  } catch (error) {
    console.error('[DASHBOARD_GET]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}
