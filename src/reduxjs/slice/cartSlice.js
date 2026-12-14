import { createSlice } from "@reduxjs/toolkit";


let loadCartFromLocalStorage = () => {
  try {
    let savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error("Error loading cart from localStorage:", error);
    return [];
  }
};

export let myCart = createSlice({
  name: "cart",
  initialState: {
    cart: loadCartFromLocalStorage(),
  },
  reducers: {
    addTocart: (oldState, req) => {
      let { payload } = req;
      let existingItem = oldState.cart.find((item) => item.id === payload.id);

      if (existingItem) {
        existingItem.qty = (existingItem.qty || 1) + 1;
      } else {
        oldState.cart.push({ ...payload, qty: payload.qty || 1 });
      }
    },
    deleteCart: (oldState, req) => {
      let { payload } = req;
      let { id } = payload;

      oldState.cart = oldState.cart.filter((obj) => obj.id != id);
    },
    updateCartQty: (oldState, req) => {
      let { payload } = req;
      let { id, amount } = payload;
      let existingItem = oldState.cart.find((item) => item.id === id);
      if (!existingItem) return;

      existingItem.qty = (existingItem.qty || 1) + amount;
      if (existingItem.qty <= 0) {
        oldState.cart = oldState.cart.filter((obj) => obj.id !== id);
      }
    },
  },
});

export const { addTocart, deleteCart, updateCartQty } = myCart.actions
export default myCart.reducer