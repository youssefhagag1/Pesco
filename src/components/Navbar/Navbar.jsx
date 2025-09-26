import React, { useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faList, 
  faAngleDown, 
  faFire, 
  faStar, 
  faHeart, 
  faBagShopping,
  faUser, 
} from '@fortawesome/free-solid-svg-icons';

import NavbarStyles from "./Navbar.module.css"
import { Link, NavLink } from 'react-router-dom';
import CategoryList from '../CategoryList/CategoryList';
import { Container } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../../rtk/Slices/cart-slice';
import { getProducts } from '../../rtk/Slices/whishlist-slice';
function Navbar() {
  const {cart} = useSelector(state => state.cart);
  const {list} = useSelector(state => state.wishlist)
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("user"))
  useEffect(() => {
   if(user){
    dispatch(fetchCart(user.id))
    dispatch(getProducts(user.id))
   }
  } ,[])
  return (
    <div className={NavbarStyles.navbar}>
      <Container >
          <div className={NavbarStyles.parts}>
            <div className={`d-flex align-items-center position-relative gap-3 bg-white p-2 rounded ${NavbarStyles.category}`}>
            <FontAwesomeIcon icon={faList}/>
            <span>Products Category</span>
            <FontAwesomeIcon icon={faAngleDown}/>
            <div className={NavbarStyles.categories}>
              <CategoryList/>
            </div>
          </div>
          <ul className={NavbarStyles.links}>
            <li >
                <NavLink to="/" >Home</NavLink>
            </li>
            <li >
                <NavLink to="/shop">Shop</NavLink>
            </li>
            <li >
                <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
          <div className='d-flex align-items-center gap-3'>
            <div className='text-danger fw-bold fs-5'>
              <FontAwesomeIcon icon={faFire}/>
              <span className='ms-2'>Deal</span>
            </div>
               <FontAwesomeIcon icon={faStar}/>
            <div className='position-relative'>
              <Link className={NavbarStyles.link} to={user ? "/wishlist" : "/login"}><FontAwesomeIcon icon={faHeart} className='fs-4'/></Link>
                <span className={NavbarStyles.num}>{list?.products?.length || 0}</span>
            </div>
            <FontAwesomeIcon icon={faStar}/>
            <div className='position-relative'>
                <Link className={NavbarStyles.link} to={user ? "/cart" : "/login"}><FontAwesomeIcon icon={faBagShopping} className='fs-4'/></Link>
                <span className={NavbarStyles.num}>{cart?.products?.length || 0}</span>
            </div>
            <FontAwesomeIcon icon={faStar}/>
            <div className='position-relative'>
                <Link className={NavbarStyles.link} to={user ? "/profile" : "/login"}><FontAwesomeIcon icon={faUser} className='fs-4'/></Link>
            </div>
          </div>
          </div>
        </Container>
    </div>
  )
}

export default Navbar
