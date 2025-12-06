import { configureStore } from "@reduxjs/toolkit";
import { CartSlice } from "./cartSlice";
export const store = configureStore({
  reducer: {
    cartSlice: CartSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
