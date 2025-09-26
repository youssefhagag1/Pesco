import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import Home from './components/Home/Home'
import Shop from "./components/Shop/Shop"
import { Route, Routes } from 'react-router-dom'
import Category from './components/Category/Category'
import ProductDetails from './components/ProductDetails/ProductDetails'
import Footer from './components/Footer/Footer'
import Login from "./components/Auth/Login/Login"
import Signup from "./components/Auth/Signup/Signup"
import Cart from './components/Cart/Cart'
import Checkout from './components/Checkout/Checkout'
import Wishlist from './components/wishlist/Wishlist'
import Contact from './components/Contact/Contact'
import Profile from './components/Profile/Profile'
import Account from './components/Account/Account'
import OrdersHistory from './components/OrdersHistory/OrdersHistory'
import Shipped from './components/Shipped/Shipped'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
function App() {

  return (
  <>
    <Header/>
    <ScrollToTop/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/shop' element={<Shop/>}/>
      <Route path='/shop/:slug' element={<Category/>}/>
      <Route path='/shop/:slug/:id' element={<ProductDetails/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/wishlist' element={<Wishlist/>}/>
      <Route path='/cart/checkout' element={<Checkout/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/profile' element={<Profile/>}>
        <Route index element={<Account/>}/>
        <Route path='account' element={<Account/>}/>
        <Route path='history' element={<OrdersHistory/>}/>
        <Route path='shippedProducts' element={<Shipped/>}/>
      </Route>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Signup/>}/>
    </Routes>
    <Footer/>
  </>      
  )
}

export default App
