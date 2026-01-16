import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./userSlices/authSlice";
import productsReducer from "../redux/userSlices/product";
import cartReducer from "../redux/userSlices/cartSlice";
import notificationReducer from "./userSlices/notification";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    userCart: cartReducer,
    notifications: notificationReducer,
  },
});
