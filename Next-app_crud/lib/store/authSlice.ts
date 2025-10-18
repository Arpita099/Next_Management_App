import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthState } from '@/types';
import { apiClient } from '@/lib/api';

const initialState: AuthState = {
  token: null,
  email: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const login = createAsyncThunk(
  'auth/login',
  async (email: string, { rejectWithValue }) => {
    try {
      console.log('Auth slice: Calling API login with email:', email);
      const response = await apiClient.login(email);
      console.log('Auth slice: API response:', response);

      // Store token in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', response.token);
        console.log('Auth slice: Token stored in localStorage');
      }
      return { token: response.token, email };
    } catch (error: any) {
      console.error('Auth slice: Login error:', error);
      console.error('Auth slice: Error response:', error.response?.data);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to login';
      console.error('Auth slice: Error message:', errorMessage);
      return rejectWithValue(errorMessage);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.email = null;
      state.isAuthenticated = false;
      state.error = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
      }
    },
    restoreAuth: (state, action: PayloadAction<{ token: string; email: string }>) => {
      state.token = action.payload.token;
      state.email = action.payload.email;
      state.isAuthenticated = true;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.email = action.payload.email;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });
  },
});

export const { logout, restoreAuth, clearError } = authSlice.actions;
export default authSlice.reducer;
