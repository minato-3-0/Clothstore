import { configureStore } from "@reduxjs/toolkit";
import auth from "./slices/authSlice";
import cart from "./slices/cartSlice";
import products from "./slices/productsSlice";
import ui from "./slices/uiSlice";

export default configureStore({
  reducer: { auth, cart, products, ui },
});