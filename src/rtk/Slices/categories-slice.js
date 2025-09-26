import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const fetchCategories = createAsyncThunk("categoriesSlice/fetchCategories" , async () => {
   const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`);
    return res.data;
})
const categoriesSlice = createSlice({
    initialState : [],
    name : "categoriesSlice",
    reducers:{},
    extraReducers :(builder) => {
        builder.addCase(fetchCategories.fulfilled , (state , action) => {
            return action.payload;
        })
    } 
})

export const {} = categoriesSlice.actions;

export default categoriesSlice.reducer;