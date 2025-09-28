import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    loading: false,
    value: 0,
  },
  reducers: {
    setLoading1: (state, action) => {
      state.loading = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setLoading1 } = counterSlice.actions;

export default counterSlice.reducer;
