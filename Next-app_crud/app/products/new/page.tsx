'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { createProduct } from '@/lib/store/productsSlice';
import { ProductFormData } from '@/types';
import { Navbar } from '@/components/layout/Navbar';
import { ProductForm } from '@/components/products/ProductForm';
import { Alert } from '@/components/ui/Alert';

export default function NewProductPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { loading, error } = useAppSelector((state) => state.products);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (data: ProductFormData) => {
    try {
      await dispatch(createProduct(data)).unwrap();
      setSuccessMessage('Product created successfully!');
      setTimeout(() => {
        router.push('/products');
      }, 1500);
    } catch (err) {
      console.error('Failed to create product:', err);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create New Product
          </h1>
          <p className="text-gray-600">
            Add a new product to your inventory
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6">
            <Alert type="success" message={successMessage} />
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6">
            <Alert type="error" message={error} />
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 md:p-8">
          <ProductForm
            onSubmit={handleSubmit}
            isLoading={loading}
            mode="create"
          />
        </div>
      </div>
    </div>
  );
}
