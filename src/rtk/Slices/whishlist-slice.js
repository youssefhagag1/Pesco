import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const API_URL = `${import.meta.env.VITE_API_URL}/wishlist`
export const getProducts = createAsyncThunk("wishlist/getProducts" , async (userId) => {
    const res = await axios.get(`${API_URL}?userId=${userId}`);
    return res.data[0];
})
export const addProduct = createAsyncThunk(
  "wishlist/addProduct",
  async ({ userId, product }) => {
    const res = await axios.get(`${API_URL}?userId=${userId}`);

    if (res.data.length === 1) {
      let list = res.data[0];

      const isExist = list.products.some((p) => p.id === product.id);

      if (!isExist) {
        list.products.push(product);
        const addRes = await axios.put(`${API_URL}/${list.id}`, list);
        return addRes.data;
      } else {
        return list;
      }
    } else {
      const newList = {
        userId: userId,
        products: [product],
      };
      const addRes = await axios.post(API_URL, newList);
      return addRes.data;
    }
  }
);
export const deleteProduct = createAsyncThunk("wishlist/deleteProduct" , async ({userId , productId}) => {
    const res = await axios.get(`${API_URL}?userId=${userId}`);
    let list = res.data[0];
    let products = list.products.filter(product => product.id !== productId);
    const delRes = await axios.patch(`${API_URL}/${list.id}` , {products : products});
    return delRes.data;
})
export const wishlistSlice = createSlice({
    initialState : {
        error : null,
        loading : false,
        list : null
    },
    name:"wishlist",
    reducers:{},
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.pending , (state , action) => {
                state.loading = true;
            })
            .addCase(getProducts.fulfilled , (state , action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(getProducts.rejected , (state , action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addProduct.pending , (state , action) => {
                state.loading = true;
            })
            .addCase(addProduct.fulfilled , (state , action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(addProduct.rejected , (state , action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase( deleteProduct.pending , (state , action) => {
                state.loading = true;
            })
            .addCase(deleteProduct.fulfilled , (state , action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(deleteProduct.rejected , (state , action) => {
                state.loading = false;
                state.error = action.error.message;
            })
        }
})

export default wishlistSlice.reducer;