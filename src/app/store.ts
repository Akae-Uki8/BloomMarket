import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../store/cartSlice";
import flowersReducer from "../store/flowersSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    flowers: flowersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
