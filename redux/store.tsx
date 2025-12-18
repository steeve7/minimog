import { configureStore } from "@reduxjs/toolkit";
import currencyReducer from './slices/currencySlice'
import uiReducer from "./slices/uiSlice";
import languageReducer from "./slices/languageSlice";
import mobileMenu from './slices/mobileMenuSlice'
// create a type dispatch hook
import { useDispatch } from "react-redux";
// import { Dispatch } from "redux";

// create the redux store

export const store = configureStore({
  reducer: {
    // counter: counterReducer, // add the counterslice to the store
    currency: currencyReducer,
    ui: uiReducer,
    language: languageReducer,
    mobileMenu: mobileMenu,
  },
});

// define typescript types

export type RootState = ReturnType<typeof store.getState>; // gets the global state type
export type AppDispatch = typeof store.dispatch; // define the dispatch type

export default store