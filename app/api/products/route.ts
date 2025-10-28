import { NextResponse } from 'next/server';
import { products } from '@/lib/utils/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const category = searchParams.get('category');

    let filteredProducts = [...products];

    if (search) {
      const searchLower = search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    if (category && category !== 'all') {
      filteredProducts = filteredProducts.filter((p) => p.category === category);
    }

    return NextResponse.json(filteredProducts);
  } catch (error) {
    console.error('[PRODUCTS_GET]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const newProduct = {
      id: String(products.length + 1),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    products.push(newProduct);

    return NextResponse.json(newProduct);
  } catch (error) {
    console.error('[PRODUCTS_POST]', error);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}
