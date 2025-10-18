'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ProductFormData, Category } from '@/types';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { apiClient } from '@/lib/api';

interface ProductFormProps {
  initialData?: Partial<ProductFormData> & { categoryName?: string };
  onSubmit: (data: ProductFormData) => Promise<void>;
  isLoading: boolean;
  mode: 'create' | 'edit';
}

interface FormErrors {
  name?: string;
  description?: string;
  price?: string;
  categoryId?: string;
  images?: string;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  onSubmit,
  isLoading,
  mode,
}) => {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const [formData, setFormData] = useState<ProductFormData>({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price || 0,
    categoryId: initialData?.categoryId || '',
    images: initialData?.images || [],
  });

  const [imageInput, setImageInput] = useState(
    initialData?.images?.[0] || ''
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await apiClient.getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const validateField = (
    name: keyof ProductFormData | 'images',
    value: any
  ): string | undefined => {
    switch (name) {
      case 'name':
        if (!value || value.trim().length === 0) {
          return 'Product name is required';
        }
        if (value.trim().length < 3) {
          return 'Product name must be at least 3 characters';
        }
        if (value.trim().length > 100) {
          return 'Product name must be less than 100 characters';
        }
        break;

      case 'description':
        if (!value || value.trim().length === 0) {
          return 'Description is required';
        }
        if (value.trim().length < 10) {
          return 'Description must be at least 10 characters';
        }
        if (value.trim().length > 500) {
          return 'Description must be less than 500 characters';
        }
        break;

      case 'price':
        const price = Number(value);
        if (isNaN(price)) {
          return 'Price must be a valid number';
        }
        if (price <= 0) {
          return 'Price must be greater than 0';
        }
        if (price > 1000000) {
          return 'Price must be less than 1,000,000';
        }
        break;

      case 'categoryId':
        if (!value || value.trim().length === 0) {
          return 'Category is required';
        }
        break;

      case 'images':
        if (value && value.length > 0) {
          try {
            new URL(value);
          } catch {
            return 'Please enter a valid URL';
          }
        }
        break;
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    Object.keys(formData).forEach((key) => {
      const error = validateField(
        key as keyof ProductFormData,
        formData[key as keyof ProductFormData]
      );
      if (error) {
        newErrors[key as keyof FormErrors] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? Number(value) || 0 : value,
    }));

    // Validate field if it has been touched
    if (touched[name]) {
      const error = validateField(name as keyof ProductFormData, value);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const error = validateField(name as keyof ProductFormData, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleImageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setImageInput(value);

    if (touched.images) {
      const error = validateField('images', value);
      setErrors((prev) => ({
        ...prev,
        images: error,
      }));
    }
  };

  const handleImageInputBlur = () => {
    setTouched((prev) => ({ ...prev, images: true }));

    if (imageInput.trim()) {
      const error = validateField('images', imageInput);
      setErrors((prev) => ({
        ...prev,
        images: error,
      }));

      if (!error) {
        setFormData((prev) => ({
          ...prev,
          images: [imageInput.trim()],
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        images: [],
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Update images from input
    if (imageInput.trim()) {
      formData.images = [imageInput.trim()];
    }

    // Mark all fields as touched
    const allTouched = {
      name: true,
      description: true,
      price: true,
      categoryId: true,
      images: true,
    };
    setTouched(allTouched);

    if (!validateForm()) {
      return;
    }

    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product Name */}
        <div className="md:col-span-2">
          <Input
            label="Product Name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name}
            required
            placeholder="Enter product name"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <Textarea
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.description}
            required
            rows={4}
            placeholder="Enter detailed product description"
          />
        </div>

        {/* Price */}
        <div>
          <Input
            label="Price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.price}
            required
            placeholder="0.00"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
            <span className="text-accent-500 ml-1">*</span>
          </label>
          {loadingCategories ? (
            <div className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-500">
              Loading categories...
            </div>
          ) : (
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                errors.categoryId
                  ? 'border-accent-500 focus:ring-accent-500'
                  : 'border-gray-300'
              }`}
              required
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          )}
          {errors.categoryId && (
            <p className="mt-1 text-sm text-accent-600">{errors.categoryId}</p>
          )}
        </div>

        {/* Image URL */}
        <div className="md:col-span-2">
          <Input
            label="Image URL"
            name="imageUrl"
            type="url"
            value={imageInput}
            onChange={handleImageInputChange}
            onBlur={handleImageInputBlur}
            error={errors.images}
            placeholder="https://example.com/image.jpg"
            helperText="Provide a URL to an image for this product"
          />
        </div>
      </div>

      {/* Image Preview */}
      {imageInput && !errors.images && (
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image Preview
          </label>
          <div className="w-full max-w-md h-64 bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={imageInput}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        </div>
      )}

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" isLoading={isLoading}>
          {mode === 'create' ? 'Create Product' : 'Update Product'}
        </Button>
      </div>
    </form>
  );
};
