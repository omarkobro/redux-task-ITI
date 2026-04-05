import { createSlice } from '@reduxjs/toolkit';

const initialState = { product: null };

export const selectedProdcutSlice = createSlice({
  name: 'selectedProdcut',
  initialState,
  reducers: {
    selectProduct: (state, action) => {
      console.log(state);

      state.product = action.payload;
      console.log(state.product);
    },
  },
});

// Action creators are generated for each case reducer function
export const { selectProduct } = selectedProdcutSlice.actions;

export default selectedProdcutSlice.reducer;

//action : type && payload

// Action creator
// function increment(amount) {
//   return { type: 'counter/incremented', payload: amount }
// }
