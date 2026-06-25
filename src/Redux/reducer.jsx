import { combineReducers } from "@reduxjs/toolkit";
import customer from "../Pages/Customer/Store/customerSlice";
export const rootReducer = combineReducers({
  customer,
});
