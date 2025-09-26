import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const API_URL = `${import.meta.env.VITE_API_URL}/orders`
export const getOrder = createAsyncThunk("ordersSlice/getOrder" , async(id) => {
    const res = await axios.get(`${API_URL}?userId=${id}`);
    return res.data[0];
})
export const addOrder = createAsyncThunk("ordersSlice/addOrder" , async (order) => {
    const res = await axios.get(`${API_URL}?userId=${order.userId}`);
    if(res.data.length === 0){
        const newOrder = {
            userId : order.userId,
            userInfo : order.userInfo,
            list : [
                {
                    date : new Date(),
                    products : order.products
                }
            ]
        }
        const newUser = await axios.post(API_URL , newOrder);
        return newUser.data;
    }else{
        const existing = res.data[0];

        existing.list = [...existing.list, {date: new Date() , products : order.products }];

        const newOrder = await axios.put(`${API_URL}/${existing.id}`, existing);
        return newOrder.data;
    }
});


export const ordersSlice = createSlice({
    initialState : {
        loading : null, 
        error : null,
        order : null
    },
    name : "ordersSlice",
    reducers:{},
    extraReducers:(builder) => {
        builder
            .addCase(addOrder.pending , (state , action) => {
                state.loading = true;
            })
            .addCase(addOrder.fulfilled , (state , action) => {
                state.loading = false;
                state.order = action.payload
            })
            .addCase(addOrder.rejected , (state , action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(getOrder.pending , (state , action) => {
                state.loading = true;
            })
            .addCase(getOrder.fulfilled , (state , action) => {
                state.loading = false;
                state.order = action.payload
            })
            .addCase(getOrder.rejected , (state , action) => {
                state.loading = false;
                state.error = action.error.message;
            })
    }
})

export const {} = ordersSlice.actions;

export default ordersSlice.reducer;
