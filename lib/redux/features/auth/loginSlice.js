import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../../../service/supabase";

const initialState = {
  userData: null,
  loading: false,
  error: null,
  isPending: false,
};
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
      if (role !== "customer") {
        return rejectWithValue(`${role} must login throw the web!`);
      }

      // success
      return data;
    } catch (err) {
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
      return true;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const loginSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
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
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default loginSlice.reducer;
