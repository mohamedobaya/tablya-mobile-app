import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import colors from "../../../assets/themes/color";

const THEME_STORAGE_KEY = "@app_theme";

const initialState = {
  mode: "light", // 'light' or 'dark'
  colors: colors.light, // Store the actual color object
  isLoading: false,
};

// Async thunk to load theme from AsyncStorage
export const loadTheme = createAsyncThunk("theme/loadTheme", async () => {
  try {
    const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme || "light";
  } catch (error) {
    console.error("Error loading theme:", error);
    return "light";
  }
});

// Async thunk to save theme to AsyncStorage
const saveThemeToStorage = async (mode) => {
  try {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch (error) {
    console.error("Error saving theme:", error);
  }
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      state.colors = state.mode === "light" ? colors.light : colors.dark;
      saveThemeToStorage(state.mode);
    },
    setTheme: (state, action) => {
      state.mode = action.payload; // 'light' or 'dark'
      state.colors = action.payload === "light" ? colors.light : colors.dark;
      saveThemeToStorage(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTheme.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadTheme.fulfilled, (state, action) => {
        state.mode = action.payload;
        state.colors = action.payload === "light" ? colors.light : colors.dark;
        state.isLoading = false;
      })
      .addCase(loadTheme.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
