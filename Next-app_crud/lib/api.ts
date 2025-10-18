import axios, { AxiosInstance, AxiosError } from 'axios';
import { Product, ProductFormData, PaginationParams, Category, PaginatedResponse } from '@/types';

// API Base URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.bitechx.com';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        if (typeof window !== 'undefined') {
          const token = this.getToken();
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle unauthorized - clear token
          if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  // Auth endpoints
  async login(email: string): Promise<{ token: string }> {
    console.log('API Client: Sending login request to:', `${API_BASE_URL}/auth`);
    console.log('API Client: Request body:', { email });
    try {
      const response = await this.client.post('/auth', { email });
      console.log('API Client: Login response status:', response.status);
      console.log('API Client: Login response data:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('API Client: Login request failed');
      console.error('API Client: Error status:', error.response?.status);
      console.error('API Client: Error data:', error.response?.data);
      console.error('API Client: Error message:', error.message);
      throw error;
    }
  }

  // Product endpoints
  async getProducts(params?: PaginationParams): Promise<PaginatedResponse<Product>> {
    console.log('API Client: Fetching products with params:', params);
    const response = await this.client.get('/products', { params });
    console.log('API Client: Products response data type:', Array.isArray(response.data) ? 'array' : 'object');
    console.log('API Client: Products count:', Array.isArray(response.data) ? response.data.length : 'N/A');

    // If API returns array directly, wrap it with totalCount
    if (Array.isArray(response.data)) {
      console.log('API Client: Response is array, length:', response.data.length);

      // Check if total count is in headers (common REST API pattern)
      const totalCountHeader = response.headers['x-total-count'] ||
                               response.headers['X-Total-Count'] ||
                               response.headers['x-total'] ||
                               response.headers['X-Total'];

      if (totalCountHeader) {
        const totalCount = parseInt(totalCountHeader, 10);
        console.log('API Client: Found total count in headers:', totalCount);
        return {
          data: response.data,
          totalCount: totalCount,
        };
      }

      // If API doesn't provide pagination info and returns a page of results,
      // estimate total count based on whether we got a full page
      const limit = params?.limit || 12;
      const offset = params?.offset || 0;

      if (response.data.length < limit) {
        // Last page - total is offset + actual count
        const estimatedTotal = offset + response.data.length;
        console.log('API Client: Last page detected, estimated total:', estimatedTotal);
        return {
          data: response.data,
          totalCount: estimatedTotal,
        };
      } else {
        // Full page - assume there might be more, add at least one more page worth
        const estimatedTotal = offset + response.data.length + 1;
        console.log('API Client: Full page, estimated minimum total:', estimatedTotal);
        return {
          data: response.data,
          totalCount: estimatedTotal,
        };
      }
    }

    // If API returns object with pagination info
    console.log('API Client: Response is object:', response.data);
    return response.data;
  }

  async searchProducts(searchedText: string): Promise<PaginatedResponse<Product>> {
    const response = await this.client.get('/products/search', {
      params: { searchedText },
    });
    // If API returns array directly, wrap it with totalCount
    if (Array.isArray(response.data)) {
      return {
        data: response.data,
        totalCount: response.data.length,
      };
    }
    return response.data;
  }

  async getProductBySlug(slug: string): Promise<Product> {
    const response = await this.client.get(`/products/${slug}`);
    return response.data;
  }

  async createProduct(data: ProductFormData): Promise<Product> {
    const response = await this.client.post('/products', data);
    return response.data;
  }

  async updateProduct(slug: string, data: Partial<ProductFormData>): Promise<Product> {
    const response = await this.client.put(`/products/${slug}`, data);
    return response.data;
  }

  async deleteProduct(slug: string): Promise<Product> {
    console.log('API Client: Deleting product with slug:', slug);
    console.log('API Client: DELETE request to:', `${API_BASE_URL}/products/${slug}`);
    try {
      const response = await this.client.delete(`/products/${slug}`);
      console.log('API Client: Delete response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('API Client: Delete failed');
      console.error('API Client: Error status:', error.response?.status);
      console.error('API Client: Error data:', error.response?.data);
      console.error('API Client: Error message:', error.message);
      throw error;
    }
  }

  // Categories endpoint
  async getCategories(): Promise<Category[]> {
    const response = await this.client.get('/categories');
    return response.data;
  }
}

export const apiClient = new ApiClient();
