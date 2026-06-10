import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { CountriesState, Country } from "../app/types";

export const fetchCountries = createAsyncThunk(
  "countries/fetchCountries",
  async () => {
    const response = await fetch(
      "https://restcountries.com/v2/all?fields=name,region,flag",
    );
    if (!response.ok) {
      throw new Error("Failed to fetch countries.");
    }
    const data = await response.json();
    return data as Country[];
  },
);

const initialState: CountriesState = {
  countries: [],
  error: null,
  status: "idle",
  selectedContinent: "All",
};

const countriesSlice = createSlice({
  name: "countriesSlice",
  initialState: initialState,
  reducers: {
    setContinent: (state, action) => {
      state.selectedContinent = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.countries = action.payload;
        state.status = "success";
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.countries = [];
        state.error = action.error.message || "Something went wrong.";
        state.status = "failed";
      });
  },
});

const countriesReducer = countriesSlice.reducer;

export const { setContinent } = countriesSlice.actions;

export default countriesReducer;
