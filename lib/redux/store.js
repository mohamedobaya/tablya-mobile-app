import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./features/themeSlice";
import loginReducer from "./features/auth/loginSlice";
import registerReducer from "./features/auth/registerSlice";
import cartReducer from "./features/cartSlice";
import locationReducer from "./features/locationSlice";
import { authAPI } from "./APIs/authAPI";
import { cookersAPI } from "./APIs/cookersAPI";
import { menusAPI } from "./APIs/menusAPI";
import { favouritesAPI } from "./APIs/favouritesAPI";
import { ordersAPI } from "./APIs/ordersAPI";
import { ordersRealtimeAPI } from "./APIs/ordersRealtimeAPI";
import { orderHistoryAPI } from "./APIs/orderHistoryAPI";
import { reviewsAPI } from "./APIs/reviewsAPI";
import { personalInfoAPI } from "./APIs/personalInfoSlice";
import { addressAPI } from "./APIs/addressAPI";
import { reportsAPI } from "./APIs/reportsAPI";
import { deliveryAPI } from "./APIs/deliveryAPI";
import { settingsAPI } from "./APIs/settingsAPI";
import { deliveryOrderAPI } from "./APIs/deliveryOrderAPI";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    auth: loginReducer,
    register: registerReducer,
    cart: cartReducer,
    location: locationReducer,
    [authAPI.reducerPath]: authAPI.reducer,
    [cookersAPI.reducerPath]: cookersAPI.reducer,
    [menusAPI.reducerPath]: menusAPI.reducer,
    [favouritesAPI.reducerPath]: favouritesAPI.reducer,
    [ordersAPI.reducerPath]: ordersAPI.reducer,
    [ordersRealtimeAPI.reducerPath]: ordersRealtimeAPI.reducer,
    [orderHistoryAPI.reducerPath]: orderHistoryAPI.reducer,
    [reviewsAPI.reducerPath]: reviewsAPI.reducer,
    [personalInfoAPI.reducerPath]: personalInfoAPI.reducer,
    [addressAPI.reducerPath]: addressAPI.reducer,
    [reportsAPI.reducerPath]: reportsAPI.reducer,
    [deliveryAPI.reducerPath]: deliveryAPI.reducer,
    [deliveryOrderAPI.reducerPath]: deliveryOrderAPI.reducer,
    [settingsAPI.reducerPath]: settingsAPI.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authAPI.middleware,
      cookersAPI.middleware,
      menusAPI.middleware,
      favouritesAPI.middleware,
      ordersAPI.middleware,
      ordersRealtimeAPI.middleware,
      orderHistoryAPI.middleware,
      reviewsAPI.middleware,
      personalInfoAPI.middleware,
      addressAPI.middleware,
      reportsAPI.middleware,
      deliveryAPI.middleware,
      deliveryOrderAPI.middleware,
      settingsAPI.middleware
    ),
});
