import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// fetchCart
export const fetchCart = createAsyncThunk("cart/fetchCart", async (userId) => {
  const res = await axios.get(`${API_URL}/carts?userId=${userId}`);
  return res.data.length > 0 ? res.data[0] : null;
});

// addToCart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, product }) => {
    const res = await axios.get(`${API_URL}/carts?userId=${userId}`);
    const existingCart = res.data.length > 0 ? res.data[0] : null;
    console.log(existingCart)
    if (!existingCart) {
      // create new cart
      const newCart = { userId, products: [product] };
      const postRes = await axios.post(`${API_URL}/carts`, newCart);
      return postRes.data;
    } else {
      // update existing cart
      const productIndex = existingCart.products.findIndex(
        (p) => p.id === product.id
      );

      if (productIndex >= 0) {
        existingCart.products[productIndex].amount = product.amount;
      } else {
        existingCart.products.push(product);
      }

      const putRes = await axios.put(
        `${API_URL}/carts/${existingCart.id}`,
        existingCart
      );
      return putRes.data;

    }
  }
);
export const deleteProduct = createAsyncThunk("cart/deleteProduct" , async({userId , productId}) => {
 const res = await axios.get(`${API_URL}/carts?userId=${userId}`);
 const cart = res.data[0];
 cart.products= cart.products.filter(product => product.id !== productId);

 const delRes = await axios.put(`${API_URL}/carts/${cart.id}` , cart)
 return delRes.data;
})

export const clearCart = createAsyncThunk('cart/deleteCart' , async (id) => {
  const res =  await axios.get(`${API_URL}/carts/${id}`);
  const cart = res.data;
  cart.products = [];
  const clearRes = await axios.put(`${API_URL}/carts/${id}` , cart);
  return clearRes.data;
})
export const updateAmount = createAsyncThunk("cart/updateAmount" , async ({id , productId , act}) => {
  console.log(productId)
  const res = await axios.get(`${API_URL}/carts/${id}`);
  const cart = res.data;
  const currentIndex = cart.products.findIndex(p => p.id === productId)
  if(act == "inc"){
    cart.products[currentIndex].amount += 1;
  }else{
    if(cart.products[currentIndex].amount > 1)
        cart.products[currentIndex].amount -= 1;
  }
  const updateRes = await axios.put(`${API_URL}/carts/${id}` , cart);
  return updateRes.data;
})
// slice
export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(clearCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateAmount.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateAmount.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(updateAmount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
  },
});

export default cartSlice.reducer;
