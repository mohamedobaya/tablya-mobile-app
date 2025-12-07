import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../../../service/supabase";

const initialState = {
  userData: null,
  loading: false,
  error: null,
};

export const register = createAsyncThunk(
  "auth/registerCustomer",
  async (userData, { rejectWithValue }) => {
    try {
      const { firstName, lastName, email, password, phone, address, addressDetails } = userData;

      const username = `${firstName} ${lastName}`;

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: username,
            address,
            phone,
            role: "customer",
            // Store city from addressDetails if available
            city: addressDetails?.city || null,
          },
        },
      });

      if (error) {
        return rejectWithValue(error.message);
      }

      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default registerSlice.reducer;
