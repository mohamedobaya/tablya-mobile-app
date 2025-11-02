import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./features/themeSlice";
import authReducer from "./features/auth/authSlice";
import loginReducer from "./features/auth/loginSlice";
import userReducer from "./features/auth/userSlice";
import registerReducer from "./features/auth/registerSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    auth: loginReducer,
    register: registerReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these because Supabase objects aren't serializable
        ignoredActions: ["auth/signUp/fulfilled", "auth/signIn/fulfilled"],
        ignoredPaths: ["auth.user", "auth.session"],
      },
    }),
});
