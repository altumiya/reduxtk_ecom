import { configureStore } from "@reduxjs/toolkit";
import counteSliceFile from "../slice/counterSlice";
import myCart from "../slice/cartSlice";

export let store = configureStore({
  reducer: {
    countStore: counteSliceFile,
    cartStore: myCart,
  },
});


store.subscribe(() => {
  const state = store.getState();
  try {
    localStorage.setItem("cart", JSON.stringify(state.cartStore.cart));
  } catch (error) {
    console.error("Error saving cart to localStorage:", error);
  }
});
