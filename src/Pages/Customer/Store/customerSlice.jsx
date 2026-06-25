import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./customerInitalState";
import { _setCartItems } from "./customerAction";

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCartItems: _setCartItems,
  },
});

export const {
  setCartItems,
} = cartSlice.actions;

export default cartSlice.reducer;