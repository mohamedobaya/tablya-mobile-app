import { createSlice } from "@reduxjs/toolkit";
import colors from "../../../assets/themes/color";

const initialState = {
  mode: "light", // 'light' or 'dark'
  colors: colors.light, // Store the actual color object
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      state.colors = state.mode === "light" ? colors.light : colors.dark;
    },
    setTheme: (state, action) => {
      state.mode = action.payload; // 'light' or 'dark'
      state.colors = action.payload === "light" ? colors.light : colors.dark;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
