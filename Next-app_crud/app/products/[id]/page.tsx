'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import {
  fetchProduct,
  deleteProduct,
  clearCurrentProduct,
} from '@/lib/store/productsSlice';
import { Navbar } from '@/components/layout/Navbar';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { DeleteConfirmationModal } from '@/components/products/DeleteConfirmationModal';

export default function ProductDetailsPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { currentProduct, loading, error } = useAppSelector(
    (state) => state.products
  );

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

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

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await dispatch(deleteProduct(id)).unwrap();
      router.push('/products');
    } catch (err) {
      console.error('Failed to delete product:', err);
      setIsDeleting(false);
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
          <Button
            variant="primary"
            onClick={() => router.push('/products')}
            className="mt-4"
          >
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.push('/products')}
          className="flex items-center text-primary-600 hover:text-primary-700 mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Products
        </button>

        {/* Error Alert */}
        {error && (
          <div className="mb-6">
            <Alert type="error" message={error} />
          </div>
        )}

        {currentProduct && (
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="lg:h-full">
                <div className="w-full h-96 lg:h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                  {currentProduct.images && currentProduct.images.length > 0 ? (
                    <img
                      src={currentProduct.images[0]}
                      alt={currentProduct.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <svg
                      className="w-32 h-32 text-primary-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                  )}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-8">
                {/* Category Badge */}
                <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                  {currentProduct.category.name}
                </span>

                {/* Product Name */}
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {currentProduct.name}
                </h1>

                {/* Price */}
                <div className="mb-6">
                  <p className="text-4xl font-bold text-primary-600">
                    ${currentProduct.price.toFixed(2)}
                  </p>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    Description
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {currentProduct.description}
                  </p>
                </div>

                {/* Product Meta */}
                {(currentProduct.createdAt || currentProduct.updatedAt) && (
                  <div className="mb-8 pb-8 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900 mb-3">
                      Product Information
                    </h2>
                    <div className="space-y-2 text-sm text-gray-600">
                      {currentProduct.createdAt && (
                        <p>
                          <strong>Created:</strong>{' '}
                          {new Date(currentProduct.createdAt).toLocaleString()}
                        </p>
                      )}
                      {currentProduct.updatedAt && (
                        <p>
                          <strong>Last Updated:</strong>{' '}
                          {new Date(currentProduct.updatedAt).toLocaleString()}
                        </p>
                      )}
                      <p>
                        <strong>Product ID:</strong> {currentProduct.id}
                      </p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => router.push(`/products/${currentProduct.slug}/edit`)}
                  >
                    <svg
                      className="w-5 h-5 mr-2 inline-block"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                    Edit Product
                  </Button>
                  <Button
                    variant="danger"
                    size="lg"
                    onClick={() => setDeleteModalOpen(true)}
                  >
                    <svg
                      className="w-5 h-5 mr-2 inline-block"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    Delete Product
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {currentProduct && (
        <DeleteConfirmationModal
          isOpen={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDelete}
          productName={currentProduct.name}
          isDeleting={isDeleting}
        />
      )}
    </div>
  );
}
