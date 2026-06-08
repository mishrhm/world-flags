import { createSlice } from "@reduxjs/toolkit";

const countriesSlice = createSlice({
  name: "countriesSlice",
  initialState: {
    countries: [],
  },
  reducers: {
    setCountries: (state, action) => {
      state.countries.concat(action.payload);
    },
  },
});

const countriesReducer = countriesSlice.reducer;

export const { setCountries } = countriesSlice.actions;

export default countriesReducer;
