import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/client";

export const fetchProducts = createAsyncThunk("products/list", async (params) => {
  const res = await api.get("/api/products", { params });
  return res.data;
});

export const fetchProduct = createAsyncThunk("products/detail", async (id) => {
  const res = await api.get(`/api/products/${id}`);
  return res.data;
});

const slice = createSlice({
  name: "products",
  initialState: { items: [], total: 0, page: 1, perPage: 12, filters: {}, active: null, status: "idle" },
  reducers: {
    setFilters(state, action) {
      state.filters = action.payload;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchProducts.fulfilled, (s, a) => {
      s.items = a.payload.items || [];
      s.total = a.payload.total || 0;
      s.status = "succeeded";
    })
      .addCase(fetchProducts.pending, (s) => {
        s.status = "loading";
      })
      .addCase(fetchProduct.fulfilled, (s, a) => {
        s.active = a.payload;
      });
  },
});

export const { setFilters, setPage } = slice.actions;
export default slice.reducer;