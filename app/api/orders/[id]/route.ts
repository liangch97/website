import { NextResponse } from 'next/server';
import { orders } from '@/lib/utils/data';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const order = orders.find((o) => o.id === params.id);

    if (!order) {
      return NextResponse.json({ message: 'Order not found.' }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error('[ORDER_GET]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const orderIndex = orders.findIndex((o) => o.id === params.id);

    if (orderIndex === -1) {
      return NextResponse.json({ message: 'Order not found.' }, { status: 404 });
    }

    const updatedOrder = {
      ...orders[orderIndex],
      ...body,
      updatedAt: new Date().toISOString()
    };

    orders[orderIndex] = updatedOrder;

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error('[ORDER_PUT]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}
