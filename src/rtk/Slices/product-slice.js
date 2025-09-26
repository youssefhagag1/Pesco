import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const fetchProduct = createAsyncThunk("productSlice/fetchProduct" , async (id) => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/products/${id}`);
    return res.data
})
const productSlice = createSlice({
    initialState : {},
    name : "productSlice",
    reducers : {},
    extraReducers : (builder) => {
        builder.addCase(fetchProduct.fulfilled , (state , action) =>  action.payload)
    }
})

export const {} = productSlice.actions;

export default productSlice.reducer;