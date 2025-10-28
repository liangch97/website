import { NextResponse } from 'next/server';
import { products } from '@/lib/utils/data';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = products.find((p) => p.id === params.id);

    if (!product) {
      return NextResponse.json({ message: 'Product not found.' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('[PRODUCT_GET]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const productIndex = products.findIndex((p) => p.id === params.id);

    if (productIndex === -1) {
      return NextResponse.json({ message: 'Product not found.' }, { status: 404 });
    }

    const updatedProduct = {
      ...products[productIndex],
      ...body,
      updatedAt: new Date().toISOString()
    };

    products[productIndex] = updatedProduct;

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('[PRODUCT_PUT]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const productIndex = products.findIndex((p) => p.id === params.id);

    if (productIndex === -1) {
      return NextResponse.json({ message: 'Product not found.' }, { status: 404 });
    }

    const [deletedProduct] = products.splice(productIndex, 1);

    return NextResponse.json(deletedProduct);
  } catch (error) {
    console.error('[PRODUCT_DELETE]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}
