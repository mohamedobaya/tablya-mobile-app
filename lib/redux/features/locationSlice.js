import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: "Home",
};

const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {
    setLocation: (state, action) => {
      state.value = action.payload;
    },
    resetLocation: (state) => {
      state.value = "Home";
    },
  },
});

// Export actions (setters)
export const { setLocation, resetLocation } = locationSlice.actions;

// Export selectors (getters)
export const selectLocation = (state) => state.location.value;

// Export reducer
export default locationSlice.reducer;
