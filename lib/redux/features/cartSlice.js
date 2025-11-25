import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
  cooker_id: null, // Track the current cooker
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const { id, price, price_for_customer, cooker_id } = newItem;
      const quantityToAdd = Number(newItem.quantity) || 1;
      const existingItem = state.items.find((item) => item.id === id);
      const itemPrice = Number(price_for_customer) || 0;

      if (quantityToAdd <= 0) return;

      // Validate cooker_id exists
      if (!cooker_id) {
        throw new Error("Item must have a valid cooker_id");
      }

      // Check if cart has items from a different cooker
      if (state.cooker_id !== null && state.cooker_id !== cooker_id) {
        throw new Error(
          "You already have items from another cooker, You have to clear cart first"
        );
      }

      // Set cooker_id if this is the first item
      if (state.cooker_id === null) {
        state.cooker_id = cooker_id;
      }

      if (existingItem) {
        existingItem.quantity += quantityToAdd;
        existingItem.totalPrice = existingItem.quantity * itemPrice;
      } else {
        state.items.push({
          ...newItem,
          quantity: quantityToAdd,
          totalPrice: itemPrice * quantityToAdd,
        });
      }

      state.totalQuantity += quantityToAdd;
      state.totalPrice += itemPrice * quantityToAdd;
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalPrice -= Number(existingItem.totalPrice) || 0;
        state.items = state.items.filter((item) => item.id !== id);

        // Reset cooker_id if cart becomes empty
        if (state.items.length === 0) {
          state.cooker_id = null;
        }
      }
    },

    increaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      if (existingItem) {
        const price = Number(existingItem.price_for_customer) || 0;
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
        const price = Number(existingItem.price_for_customer) || 0;
        if (existingItem.quantity > 1) {
          existingItem.quantity--;
          existingItem.totalPrice = existingItem.quantity * price;
          state.totalQuantity--;
          state.totalPrice -= price;
        } else {
          state.totalQuantity--;
          state.totalPrice -= price;
          state.items = state.items.filter((item) => item.id !== id);

          // Reset cooker_id if cart becomes empty
          if (state.items.length === 0) {
            state.cooker_id = null;
          }
        }
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      state.cooker_id = null; // Reset cooker_id when clearing cart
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

// Selector to get the current cooker_id
export const selectCookerId = (state) => state.cart.cooker_id;
