import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Country } from "@/components/constant/countries";

interface CurrencyState {
    country: string;
    code: string;
    symbol: string
}

const initialState: CurrencyState = {
  country: "United States",
  code: "USD",
  symbol: "$",
};

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<Country>) => {
      // PayloadAction gives full type safety for dispatch data
      state.country = action.payload.country;
      state.code = action.payload.code;
      state.symbol = action.payload.symbol;
    },
  },
});

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;