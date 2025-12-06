import { createSlice } from "@reduxjs/toolkit";
import type { CartSliceType, ProductType } from "../types/types";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState: CartSliceType = {
  product: [],
  totalItems: 0,
  totalPrice: 0,
};

export const CartSlice = createSlice({
  name: "cartSlice",
  initialState,
  reducers: {
    // inc the cart quantity
    incrementCount: (state, action: PayloadAction<{ id: number }>) => {
      //   state.value += action.payload
      state.totalItems = state.totalItems + 1;
      const isExist = state.product.find(
        (item) => item.id === action.payload.id
      );
      if (isExist) {
        state.product = state.product = state.product.map((item) =>
          item?.id === action.payload.id
            ? {
                ...item,
                itemQuantity: item.itemQuantity ? item.itemQuantity + 1 : 0,
              }
            : item
        );
        state.totalPrice = state.totalPrice + isExist.price;
      }
    },

    // dec the cart quantity
    decrementCount: (state, action: PayloadAction<{ id: number }>) => {
      //   state.value += action.payload
      state.totalItems = state.totalItems - 1;

      const qunatity = state.product.find(
        (item) => item.id === action.payload.id
      );
      const newQty = qunatity?.itemQuantity ? qunatity.itemQuantity - 1 : 0;
      const price = qunatity?.price || 0;
      if (newQty) {
        state.product = state.product = state.product.map((item) =>
          item?.id === action.payload.id
            ? {
                ...item,
                itemQuantity: newQty,
              }
            : item
        );
      } else {
        state.product = state.product.filter(
          (item) => item?.id !== action.payload.id
        );
      }
      if (price) {
        state.totalPrice = price ? state.totalPrice - price : 0;
      }
    },

    // add product in the  the cart quantity
    addProductInCart: (state, action: PayloadAction<ProductType>) => {
      //   state.value += action.payload
      const prevProducts = state.product;
      const isExist = prevProducts.find(
        (item) => item.id === action.payload.id
      );
      if (isExist) {
        state.product = state.product.map((item) =>
          item?.id === action.payload.id
            ? {
                ...item,
                itemQuantity: item.itemQuantity ? item.itemQuantity + 1 : 0,
              }
            : item
        );
      } else {
        state.product = [
          ...state.product,
          { ...action.payload, itemQuantity: 1 },
        ];
      }
      state.totalPrice = state.totalPrice + action.payload.price;
    },
  },
});

export const { addProductInCart, incrementCount, decrementCount } =
  CartSlice.actions;

export default CartSlice.reducer;
