import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pages: [],
};

const pageSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {
    setPages: (state, action) => {
      state.pages = action.payload;
    },
  },
});

export const { setPages } = pageSlice.actions;

export default pageSlice.reducer;