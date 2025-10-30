import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./features/themeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    // Add more reducers here as your app grows
    // user: userReducer,
    // auth: authReducer,
  },
});
