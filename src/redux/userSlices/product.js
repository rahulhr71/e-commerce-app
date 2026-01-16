import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axiosInstance";

// 🔹 Async Thunk
export const getProductsList = createAsyncThunk(
  "products/list",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/product/list");
      return response.data.products;
    } catch (e) {
      return rejectWithValue(e.message || "Failed to fetch products");
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    productsList: [],
    productsLoading: false,
    productsError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProductsList.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })
      .addCase(getProductsList.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.productsList = action.payload;
      })
      .addCase(getProductsList.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      });
  },
});

export const selectProductsList = (state) => state.products.productsList;
export const selectProductsLoading = (state) => state.products.productsLoading;
export const selectProductsError = (state) => state.products.productsError;

export default productSlice.reducer;
