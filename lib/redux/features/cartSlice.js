import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);
      const price = Number(newItem.price) || 0;

      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.quantity * price;
      } else {
        state.items.push({ ...newItem, quantity: 1, totalPrice: price });
      }

      state.totalQuantity++;
      state.totalPrice += price;
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalPrice -= Number(existingItem.totalPrice) || 0;
        state.items = state.items.filter((item) => item.id !== id);
      }
    },

    increaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      if (existingItem) {
        const price = Number(existingItem.price) || 0;
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.quantity * price;
        state.totalQuantity++;
        state.totalPrice += price;
      }
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      if (existingItem) {
        const price = Number(existingItem.price) || 0;
        if (existingItem.quantity > 1) {
          existingItem.quantity--;
          existingItem.totalPrice = existingItem.quantity * price;
          state.totalQuantity--;
          state.totalPrice -= price;
        } else {
          state.totalQuantity--;
          state.totalPrice -= price;
          state.items = state.items.filter((item) => item.id !== id);
        }
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectItemQuantity = (state, itemId) => {
  const item = state.cart.items.find((item) => item.id === itemId);
  return item ? item.quantity : 0;
};
