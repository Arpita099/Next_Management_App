'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import {
  fetchProduct,
  updateProduct,
  clearCurrentProduct,
} from '@/lib/store/productsSlice';
import { ProductFormData } from '@/types';
import { Navbar } from '@/components/layout/Navbar';
import { ProductForm } from '@/components/products/ProductForm';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Alert } from '@/components/ui/Alert';

export default function EditProductPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { currentProduct, loading, error } = useAppSelector(
    (state) => state.products
  );
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (id) {
      dispatch(fetchProduct(id));
    }

    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id, isAuthenticated, router]);

  const handleSubmit = async (data: ProductFormData) => {
    try {
      await dispatch(updateProduct({ slug: id, data })).unwrap();
      setSuccessMessage('Product updated successfully!');
      setTimeout(() => {
        router.push(`/products/${id}`);
      }, 1500);
    } catch (err) {
      console.error('Failed to update product:', err);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading && !currentProduct) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <LoadingSpinner size="lg" text="Loading product..." />
      </div>
    );
  }

  if (!currentProduct && !loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Alert type="error" message="Product not found" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Edit Product
          </h1>
          <p className="text-gray-600">Update product information</p>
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
        {currentProduct && (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 md:p-8">
            <ProductForm
              initialData={{
                name: currentProduct.name,
                description: currentProduct.description,
                price: currentProduct.price,
                categoryId: currentProduct.category.id,
                images: currentProduct.images,
              }}
              onSubmit={handleSubmit}
              isLoading={loading}
              mode="edit"
            />
          </div>
        )}
      </div>
    </div>
  );
}
