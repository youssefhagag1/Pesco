import React from 'react'
import HeaderStyles from "./Header.module.css"
import SearchHeader from '../SearchHeader/SearchHeader'
import Navbar from '../Navbar/Navbar'
import NavbarSmallScreens from '../NavbarSmallScreens/NavbarSmallScreens'
import { useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation();
  if(location.pathname == "/login" || location.pathname == "/register") return null;
  return (
    <div className={HeaderStyles.header}>
      <div className='d-none d-lg-block '>
        <SearchHeader/>
        <Navbar/>
      </div>
      <div className='d-block d-lg-none'>
        <NavbarSmallScreens/>
      </div>
    </div>
  )
}

export default Header
