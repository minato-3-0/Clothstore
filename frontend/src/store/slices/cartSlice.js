import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "cart",
  initialState: { items: [], coupon: null },
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      const existing = state.items.find((i) => i.variantId === item.variantId);
      if (existing) existing.quantity += item.quantity || 1;
      else state.items.push({ ...item, quantity: item.quantity || 1 });
    },
    removeItem(state, action) {
      const id = action.payload;
      state.items = state.items.filter((i) => i.variantId !== id);
    },
    updateItemQty(state, action) {
      const { variantId, quantity } = action.payload;
      const existing = state.items.find((i) => i.variantId === variantId);
      if (existing) existing.quantity = quantity;
    },
    applyCoupon(state, action) {
      state.coupon = action.payload;
    },
    clearCart(state) {
      state.items = [];
      state.coupon = null;
    },
  },
});

export const { addItem, removeItem, updateItemQty, applyCoupon, clearCart } = slice.actions;
export default slice.reducer;