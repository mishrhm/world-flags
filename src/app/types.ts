export interface Country {
  name: string;
  region: string;
  flag: string;
}

export interface CountriesState {
  countries: Country[];
  selectedContinent: string;
  error: string | null;
  status: "idle" | "loading" | "success" | "failed";
}
