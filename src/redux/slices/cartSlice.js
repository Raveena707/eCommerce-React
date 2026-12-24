import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItem: []
};

export const cartSlice = createSlice({
  name: "prodCart",
  initialState,
  reducers: {
    addProductIntoCart: (state, action) => {
      const exists = state.cartItem.some((item) => item.id === action.payload.id);
      if (!exists) state.cartItem.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.cartItem = state.cartItem.filter(
        (item) => item.id !== action.payload,
      );
    },
  },
});

// Action creators are generated for each case reducer function
export const { addProductIntoCart,removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
