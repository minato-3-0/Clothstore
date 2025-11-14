import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/client";

export const login = createAsyncThunk("auth/login", async (data) => {
  const res = await api.post("/api/auth/login", data);
  return res.data;
});

export const signup = createAsyncThunk("auth/signup", async (data) => {
  const res = await api.post("/api/auth/register", data);
  return res.data;
});

export const fetchMe = createAsyncThunk("auth/me", async () => {
  const res = await api.get("/api/users/me");
  return res.data;
});

const slice = createSlice({
  name: "auth",
  initialState: { user: null, token: null, status: "idle", error: null },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
    },
  },
  extraReducers: (b) => {
    b.addCase(login.fulfilled, (s, a) => {
      s.token = a.payload.token;
      s.user = a.payload.user;
      s.status = "succeeded";
    })
      .addCase(login.pending, (s) => {
        s.status = "loading";
      })
      .addCase(login.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.error.message;
      })
      .addCase(signup.fulfilled, (s, a) => {
        s.token = a.payload.token;
        s.user = a.payload.user;
        s.status = "succeeded";
      })
      .addCase(fetchMe.fulfilled, (s, a) => {
        s.user = a.payload;
      });
  },
});

export const { logout } = slice.actions;
export default slice.reducer;