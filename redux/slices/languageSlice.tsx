import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Language, LanguageCode } from "@/components/constant/language";

interface LanguageState {
  code: LanguageCode;
  name: string;
}

const initialState: LanguageState = {
  code: "en",
  name: "English",
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.code = action.payload.code; // already LanguageCode
      state.name = action.payload.name;
    },
  },
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
