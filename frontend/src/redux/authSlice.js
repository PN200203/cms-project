import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,
  admin: null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.admin = action.payload.admin;
      state.isLoggedIn = true;
    },

    logout: (state) => {
      state.token = null;
      state.admin = null;
      state.isLoggedIn = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;