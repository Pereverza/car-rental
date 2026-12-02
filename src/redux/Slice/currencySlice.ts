import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { fetchRatesAPI } from "../../services/api";

export const CURRENCIES = ["EUR", "USD", "ALL", "UAH"] as const;
export type Currency = (typeof CURRENCIES)[number];

interface CurrencyState {
  currency: Currency;
  /** How much of each currency you get for 1 EUR */
  rates: Record<Currency, number>;
  updated: string | null;
  isLive: boolean;
}

const saved = localStorage.getItem("currency") as Currency | null;

const initialState: CurrencyState = {
  currency: saved && CURRENCIES.includes(saved) ? saved : "EUR",
  // Fallback rates (Dec 2026) in case the API is not reachable
  rates: { EUR: 1, USD: 1.09, ALL: 89.7, UAH: 49.3 },
  updated: null,
  isLive: false,
};

export const fetchRates = createAsyncThunk("currency/fetchRates", fetchRatesAPI);

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setCurrency(state, action: PayloadAction<Currency>) {
      state.currency = action.payload;
      localStorage.setItem("currency", action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRates.fulfilled, (state, action) => {
      CURRENCIES.forEach((code) => {
        const rate = action.payload.rates[code];
        if (rate) state.rates[code] = rate;
      });
      state.updated = action.payload.updated;
      state.isLive = true;
    });
  },
});

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;
