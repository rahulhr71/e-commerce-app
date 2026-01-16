import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axiosInstance";
import { getToken } from "../../utils/authToken/saveToken";

export const getCartItems = createAsyncThunk(
  "user/cart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post(
        "cart/get",
        {},
        {
          headers: {
            token: await getToken(),
          },
        }
      );
      console.log(response.data);
      if (!response.success) {
        return rejectWithValue(response.message);
      }
      return response.cartData;
    } catch (error) {
      return rejectWithValue(error.message || "server error");
    }
  }
);

export const addCartItems = createAsyncThunk(
  "cart/add",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/cart/add", payload, {
        headers: {
          token: await getToken(),
        },
      });
      if (!response.success) {
        return rejectWithValue(response.message || "server error");
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || "server error");
    }
  }
);

export const removeCartItems = createAsyncThunk(
  "cart/remove",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/cart/update", payload, {
        headers: {
          token: await getToken(),
        },
      });
      if (!response.success) {
        return rejectWithValue(
          response.data.message || "internal server error"
        );
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || "server error");
    }
  }
);
const cartSlice = createSlice({
  name: "userCart",
  initialState: {
    cartItems: [],
    cartLoading: false,
    cartError: null,
    addcartLoading: false,
    addCartError: null,
    addCartResponse: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCartItems.pending, (state) => {
        state.cartLoading = true;
        state.cartError = null;
      })
      .addCase(getCartItems.fulfilled, (state, action) => {
        state.cartLoading = false;
        console.log(action.payload);

        state.cartItems = action.payload;
      })
      .addCase(getCartItems.rejected, (state, action) => {
        state.cartLoading = false;
        state.cartError = action.payload;
      });
  },
});

export const selectCartItems = (state) => state.userCart;
export const selectCartTotal = (state) => state.userCart;

export const selectedCartloading = (state) => state.userCart.cartLoading;

export default cartSlice.reducer;
