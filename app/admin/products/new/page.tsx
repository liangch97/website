'use client';

import { ProductForm } from '@/components/admin/product-form';

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Create New Product</h2>
        <p className="mt-1 text-sm text-gray-600">Add a new product to your catalog</p>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}
