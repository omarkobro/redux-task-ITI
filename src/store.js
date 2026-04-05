import { configureStore } from '@reduxjs/toolkit';
import products from './redux/products';
import selectedProdcutSlice from './redux/selectedProducts';

export const store = configureStore({
  reducer: {
    selectedProdcut: selectedProdcutSlice,
    products: products,
  },
});
