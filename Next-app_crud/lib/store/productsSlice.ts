import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ProductsState, Product, ProductFormData, PaginationParams } from '@/types';
import { apiClient } from '@/lib/api';

const initialState: ProductsState = {
  products: [],
  currentProduct: null,
  loading: false,
  error: null,
  totalPages: 1,
  currentPage: 1,
  searchQuery: '',
  totalCount: 0,
};

const PAGE_SIZE = 4;

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params: PaginationParams = {}, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { products: ProductsState };
      const searchQuery = state.products.searchQuery;

      // Use search endpoint if there's a search query
      if (searchQuery) {
        const response = await apiClient.searchProducts(searchQuery);
        return response;
      }

      const response = await apiClient.getProducts(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch products'
      );
    }
  }
);

export const fetchProduct = createAsyncThunk(
  'products/fetchProduct',
  async (slug: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.getProductBySlug(slug);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch product'
      );
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (data: ProductFormData, { rejectWithValue }) => {
    try {
      const response = await apiClient.createProduct(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create product'
      );
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ slug, data }: { slug: string; data: Partial<ProductFormData> }, { rejectWithValue }) => {
    try {
      const response = await apiClient.updateProduct(slug, data);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update product'
      );
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (productId: string) => {
    // Delete product locally without API call
    console.log('Products Slice: Deleting product locally with ID:', productId);
    return productId;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        console.log('Products Slice: Received payload:', action.payload);
        console.log('Products Slice: Total count:', action.payload.totalCount);
        console.log('Products Slice: Products count:', action.payload.data.length);

        state.products = action.payload.data;
        state.totalCount = action.payload.totalCount;
        // Calculate total pages based on PAGE_SIZE (4 products per page)
        state.totalPages = Math.ceil(action.payload.totalCount / PAGE_SIZE);

        console.log('Products Slice: Total pages:', state.totalPages);
        console.log('Products Slice: Current page:', state.currentPage);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch product
      .addCase(fetchProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create product
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products.unshift(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update product
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.products.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.products[index] = action.payload;
        }
        state.currentProduct = action.payload;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete product
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products = state.products.filter((p) => p.id !== action.payload);
        // Decrease total count
        if (state.totalCount > 0) {
          state.totalCount -= 1;
        }
        // Recalculate total pages
        state.totalPages = Math.ceil(state.totalCount / PAGE_SIZE);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSearchQuery, setCurrentPage, clearCurrentProduct, clearError } = productsSlice.actions;
export default productsSlice.reducer;
