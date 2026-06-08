import { configureStore } from "@reduxjs/toolkit";
import countriesReducer from "../features/countriesSlice";

export const store = configureStore({
  reducer: {
    countriesReducer: countriesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type CountriesDispatch = typeof store.dispatch;
