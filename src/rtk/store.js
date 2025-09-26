import { configureStore } from "@reduxjs/toolkit";
import categoriesSlice from "./Slices/categories-slice"
import productsSlice from "./Slices/products-slice"
import productSlice from "./Slices/product-slice"
import  reviweSlice  from "./Slices/reviwe-slice";
import loginSlice from "./Slices/login-slice"
import cartSlice  from "./Slices/cart-slice";
import ordersSlice  from "./Slices/orders-slice";
import  wishlistSlice  from "./Slices/whishlist-slice";
export const store = configureStore({
    reducer: {
        categories : categoriesSlice,
        products : productsSlice,
        product : productSlice,
        productReviwe : reviweSlice,
        login : loginSlice,
        cart : cartSlice,
        order : ordersSlice,
        wishlist : wishlistSlice
    } 
})