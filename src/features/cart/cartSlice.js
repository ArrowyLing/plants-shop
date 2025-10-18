import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = { items: {} }; // { [id]: { id, name, price, img, qty } }

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addOne: (state, action) => {
      const p = action.payload;
      if (!state.items[p.id]) state.items[p.id] = { ...p, qty: 1 };
    },
    inc: (state, action) => {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    dec: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty -= 1;
        if (state.items[id].qty <= 0) delete state.items[id];
      }
    },
    removeItem: (state, action) => { delete state.items[action.payload]; },
    clear: (state) => { state.items = {}; },
  },
});

export const { addOne, inc, dec, removeItem, clear } = cartSlice.actions;
export default cartSlice.reducer;

// selectors
const selectMap = (state) => state.cart.items;
export const selectCartItems = createSelector(selectMap, (m) => Object.values(m));
export const selectCartCount  = createSelector(selectCartItems, (arr) => arr.reduce((s, it) => s + it.qty, 0));
export const selectCartTotal  = createSelector(selectCartItems, (arr) => arr.reduce((s, it) => s + it.qty * it.price, 0));
export const selectInCart     = (id) => createSelector(selectMap, (m) => Boolean(m[id]));
