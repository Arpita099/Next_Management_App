'use client';

import { Provider } from 'react-redux';
import { store } from '@/lib/store';
import { useEffect } from 'react';
import { restoreAuth } from '@/lib/store/authSlice';

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Restore auth from localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const email = localStorage.getItem('email');
      if (token && email) {
        store.dispatch(restoreAuth({ token, email }));
      }
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
