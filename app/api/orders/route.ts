import { NextResponse } from 'next/server';
import { orders } from '@/lib/utils/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let filteredOrders = [...orders];

    if (status && status !== 'all') {
      filteredOrders = filteredOrders.filter((o) => o.status === status);
    }

    filteredOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json(filteredOrders);
  } catch (error) {
    console.error('[ORDERS_GET]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const newOrder = {
      id: String(orders.length + 1),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    orders.push(newOrder);

    return NextResponse.json(newOrder);
  } catch (error) {
    console.error('[ORDERS_POST]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}
