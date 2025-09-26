import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const API_URL =  `${import.meta.env.VITE_API_URL}/productsReviews`;
export const fetchReviwe = createAsyncThunk(
  "reviweSlice/fetchReviwe",
  async (id) => {
    const res = await axios.get(
      `${API_URL}/${id}`
    );
    return res.data;
  }
);
export const addReviwe = createAsyncThunk("reviweSlice/addReviwe", async ({id, reviwe}) => {
    const res = await axios.get(`${API_URL}/${id}`);
    const reviews = res.data.reviews;
    
    reviews.push(reviwe);
    
    const addRes = await axios.patch(`${API_URL}/${id}`, { reviews: reviews });
    return addRes.data;
})

export const reviweSlice = createSlice({
  name: "reviweSlice",
  initialState: {
    error : null,
    loading : false,
    reviwes : null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
        .addCase(fetchReviwe.pending, (state, action) => {
          state.loading = true
        })
        .addCase(fetchReviwe.rejected, (state, action) => {
          state.loading = false;
          state.error = action.error.message;
        })
        .addCase(fetchReviwe.fulfilled, (state, action) => {
          state.loading = false;
          state.reviwes = action.payload
        })
        .addCase(addReviwe.pending, (state, action) => {
          state.loading = true
        })
        .addCase(addReviwe.rejected, (state, action) => {
          state.loading = false;
          state.error = action.error.message;
        })
        .addCase(addReviwe.fulfilled, (state, action) => {
          state.loading = false;
          state.reviwes = action.payload
        });
  },
});

export default reviweSlice.reducer;
