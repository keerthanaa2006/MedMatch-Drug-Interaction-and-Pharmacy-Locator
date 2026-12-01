import { createSlice } from "@reduxjs/toolkit";

const savedToken = localStorage.getItem("token");
const savedUsername = localStorage.getItem("username");
const savedRole = localStorage.getItem("role");

const initialState = {
  user: savedUsername || null,
  token: savedToken || null,
  username: savedUsername || null,
  role: savedRole || null,
  isAuthenticated: !!savedToken,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      const { token, username, role, user } = action.payload;

      state.token = token;
      state.username = username || user || null;
      state.user = user || username || null;
      state.role = role || null;
      state.isAuthenticated = true;

      localStorage.setItem("token", token);

      if (state.username) {
        localStorage.setItem("username", state.username);
      }

      if (state.role) {
        localStorage.setItem("role", state.role);
      }
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.username = null;
      state.role = null;
      state.isAuthenticated = false;

      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("role");
    },
  },

  extraReducers: (builder) => {
    builder.addCase("auth/login/fulfilled", (state, action) => {
      state.user = action.payload.user || null;
      state.token = action.payload.token || null;
      state.username = action.payload.user || null;
      state.isAuthenticated = !!action.payload.token;
    });
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;