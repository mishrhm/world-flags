import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import type { CountriesDispatch, RootState } from "../app/store";

export const useCountrySelector: TypedUseSelectorHook<RootState> = useSelector;
export const useCountryDispatch = () => useDispatch<CountriesDispatch>();
