import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  product: [
    { name: 'Phone', price: 20 },
    { name: 'Mouse', price: 10 },
    { name: 'Keyboard', price: 30 },
  ],
};

export const products = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.product = action.payload;
    },
  },
});

export const { setProducts } = products.actions;

export default products.reducer;
