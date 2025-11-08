import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./features/themeSlice";
import loginReducer from "./features/auth/loginSlice";
// import userReducer from "./features/auth/userSlice";
import registerReducer from "./features/auth/registerSlice";
import { authAPI } from "./APIs/authAPI";
import { cookersAPI } from "./APIs/cookersAPI";
import { menusAPI } from "./APIs/menusAPI";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    auth: loginReducer,
    register: registerReducer,
    [authAPI.reducerPath]: authAPI.reducer,
    [cookersAPI.reducerPath]: cookersAPI.reducer,
    [menusAPI.reducerPath]: menusAPI.reducer,
    // user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authAPI.middleware,
      cookersAPI.middleware,
      menusAPI.middleware
    ),
});
