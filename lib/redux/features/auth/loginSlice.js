import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../../../service/supabase";

const STORAGE_KEY = "@user_data";

const initialState = {
  userData: null,
  loading: false,
  error: null,
  isPending: false,
  isInitialized: false,
};

// Load user data from AsyncStorage
export const loadUserFromStorage = createAsyncThunk(
  "auth/loadUserFromStorage",
  async (_, { rejectWithValue }) => {
    try {
      // First check if we have a valid Supabase session
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        console.log("Session error:", sessionError);
        return rejectWithValue(sessionError.message);
      }

      if (!session) {
        // No valid session, clear stored data
        await AsyncStorage.removeItem(STORAGE_KEY);
        return null;
      }

      // Get stored user data
      const storedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (!storedData) {
        // If we have a session but no stored data, store the session data
        const userData = {
          user: session.user,
          session: session,
        };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
        return userData;
      }

      return JSON.parse(storedData);
    } catch (err) {
      // console.log("Load user error:", err);
      return rejectWithValue(err.message);
    }
  }
);

// handle login with approval check
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (user, { rejectWithValue }) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword(user);

      if (error) {
        return rejectWithValue(error.message);
      }

      const currentUser = data?.user;

      if (!currentUser) {
        return rejectWithValue("User not found");
      }

      // 🔍 get role from user metadata
      const role = currentUser.user_metadata?.role;

      // if cooker => can't access // TODO: check other roles
      if (role !== "customer" && role !== "delivery") {
        return rejectWithValue(`${role} must login through the web!`);
      }

      // Store user data in AsyncStorage
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (err) {
        console.error("Error storing user data:", err);
      }

      // success
      return data;
    } catch (err) {
      console.log(err);

      return rejectWithValue(err.message);
    }
  }
);

// handle logout
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        return rejectWithValue(error.message);
      }
      // Remove from AsyncStorage
      await AsyncStorage.removeItem(STORAGE_KEY);

      return true;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const loginSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // manual clearing if needed
    clearUserData: (state) => {
      state.userData = null;
      state.error = null;
      state.isPending = false;
      AsyncStorage.removeItem(STORAGE_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      // load from storage
      .addCase(loadUserFromStorage.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isInitialized = false;
      })
      .addCase(loadUserFromStorage.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
        state.error = null;
        state.isInitialized = true; // ✅ Finished checking
      })
      .addCase(loadUserFromStorage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isInitialized = true; // ✅ Finished checking (even if failed)
      })

      // login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
        state.isInitialized = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        // Check if it's a pending approval case
        if (action.payload?.type === "pending") {
          state.isPending = true;
          state.error = null;
        } else {
          state.error = action.payload;
          state.isPending = false;
        }
      })

      // logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.userData = null;
        state.error = null;
        state.isPending = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearUserData } = loginSlice.actions;
export default loginSlice.reducer;
