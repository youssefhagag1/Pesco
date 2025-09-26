import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUsers = createAsyncThunk(
  "loginSlice/fetchUsers",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/users?${id}`
      );

      if (res.data.length === 0) {
        return rejectWithValue("username or password wrong");
      }

      return res.data[0];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const loginSlice = createSlice({
  name: "loginSlice",
  initialState: { user: null, error: null, login: false },
  reducers: {
    login : (state , action) => {
      state.login = true,
      state.user = action.payload
    },
    logout: (state) => {
      state.user = null;
      state.login = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.user = action.payload;
        state.login = true; 
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.payload;
        state.login = false;
      });
  },
});

export const { logout , login } = loginSlice.actions;
export default loginSlice.reducer;
