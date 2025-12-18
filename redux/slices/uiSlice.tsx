import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UIState {
  mobileMenuOpen: boolean;
  activeMobileSubmenu: string | null;
  currencyDropdownOpen: boolean;
  languageDropdownOpen: boolean;
}

const initialState: UIState = {
  mobileMenuOpen: false,
  activeMobileSubmenu: null,
  currencyDropdownOpen: false,
  languageDropdownOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      if (!state.mobileMenuOpen) {
        state.activeMobileSubmenu = null;
      }
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
      state.activeMobileSubmenu = null;
    },
    toggleMobileSubmenu(state, action: PayloadAction<string>) {
      state.activeMobileSubmenu =
        state.activeMobileSubmenu === action.payload ? null : action.payload;
    },

    toggleCurrencyDropdown(state) {
      state.currencyDropdownOpen = !state.currencyDropdownOpen;
    },
    closeCurrencyDropdown(state) {
      state.currencyDropdownOpen = false;
    },
    toggleLanguageDropdown(state) {
      state.languageDropdownOpen = !state.languageDropdownOpen;
    },
    closeLanguageDropdown(state) {
      state.languageDropdownOpen = false;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  toggleMobileSubmenu,
  toggleCurrencyDropdown,
  closeCurrencyDropdown,
  toggleLanguageDropdown,
  closeLanguageDropdown,
} = uiSlice.actions;

export default uiSlice.reducer;
