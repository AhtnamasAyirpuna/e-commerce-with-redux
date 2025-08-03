import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      // check if item is already in the cart
      const itemIndex = state.findIndex(
        (item) => item.id === action.payload.id
      );
      if (itemIndex >= 0) {
        //if item exist in car, increse the amount
        state[itemIndex].amount += 1;
      } else {
        const newProduct = { ...action.payload, amount: 1 };
        console.log(newProduct);
        state.push(newProduct);
      }
    },
    increaseItemAmount: (state, action) => {
      const itemIndex = state.findIndex((item) => item.id === action.payload);
      if (itemIndex >= 0) {
        state[itemIndex].amount += 1;
      }
    },
    decreaseItemAmount: (state, action) => {
      const itemIndex = state.findIndex((item) => item.id === action.payload);
      if (itemIndex >= 0 && state[itemIndex].amount > 1) {
        state[itemIndex].amount -= 1;
      } else if (itemIndex >= 0) {
        state.splice(itemIndex, 1);
      }
    },
  },
});

export const { addToCart, increaseItemAmount, decreaseItemAmount } =
  cartSlice.actions;

export default cartSlice.reducer;
