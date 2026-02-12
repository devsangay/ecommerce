import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../lib/state/product.slice';

export const reducers = {
  // Add your slice reducers here
  reducers: productsReducer
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

// Types (recommended)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
