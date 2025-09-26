import React, { useEffect, useRef, useState } from 'react'
import NavbarSmall from "./NavbarSmallScreens.module.css"
import MainLogo from "../MainLogo/MainLogo.jsx"
import { Container } from 'react-bootstrap'
import { NavLink, useNavigate , Link} from 'react-router-dom'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBagShopping, faHeadset, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import Offcanvas from 'react-bootstrap/Offcanvas'
import CategoryList from "../CategoryList/CategoryList.jsx"
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../rtk/Slices/products-slice.js'

function NavbarSmallScreens() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [showedNow, setShowedNow] = useState(true)
  const [show, setShow] = useState(false)
  const searchRef = useRef();
  const products = useSelector(state => state.products);
  const dispatch = useDispatch();
  const [matchedProducts , setMatchedProducts] = useState([]);
  useEffect(() => {
  dispatch(fetchProducts())
  }, [])
  const handleClose = () => setShow(false)
  const handleShow = () => setShow(true)
    const handleSearch = (product , products) =>{
          if (!product) {
           setMatchedProducts([]);
          return;
          }
    const matched = products.filter(p => {
   return  p.title.toLowerCase().includes(product.toLowerCase())
  })
  setMatchedProducts(matched.length > 5 ? matched.slice(0 , 5) : matched);
}
  return (
    <div className={NavbarSmall.navbar}>
      <Container fluid className="d-flex align-items-center justify-content-between">
        <MainLogo />
        <div className={NavbarSmall.right}>
          <FontAwesomeIcon icon={faBagShopping} onClick={() => navigate(user ? "/cart" : "/login")}/>
          <button className={NavbarSmall.burger} onClick={handleShow}>
            <span></span>
            <span></span>
            <span></span>
          </button>

          <Offcanvas show={show} onHide={handleClose} className={NavbarSmall.offcanvas}>
            <Offcanvas.Header />
            <Offcanvas.Body className={`mx-auto d-flex flex-column gap-4 ${NavbarSmall.body}`}>
              
              {/* search bar */}
              <div className={NavbarSmall.searchBar}>
                <input type="text" placeholder="search here" className="w-100 p-2" ref={searchRef}  onChange={(e) => handleSearch(e.target.value.trim() , products)} />
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                {
        matchedProducts.length > 0 && <div className={`position-absolute z-3 bg-white w-100  pt-3 ${NavbarSmall.results}`}>
          {
            matchedProducts.map(product => (
              <Link className='d-block mb-2'
               to={`/shop/${product.slug}/${product.id}`}
                onClick={() => {
                  setMatchedProducts([]);
                  searchRef.current.value = "";
                }} 
               >{product.title.split(" " , 3).join(" ")}</Link>
            ))
          }
        </div>
      }
              </div>

              {/* buttons to toggle */}
              <div className={NavbarSmall.btns}>
                <button 
                  onClick={() => setShowedNow(true)} 
                  className={showedNow ? NavbarSmall.active : ""}
                >
                  Menu
                </button>
                <button 
                  onClick={() => setShowedNow(false)} 
                  className={!showedNow ? NavbarSmall.active : ""}
                >
                  Category
                </button>
              </div>

              {showedNow ? (
                <ul className={`m-0 p-0 ${NavbarSmall.links}`}>
                  <li><NavLink to={"/"}>Home</NavLink></li>
                  <li><NavLink to="/shop">Shop</NavLink></li>
                  <li><NavLink to={user ? "/wishlist" : "/login"}>Whishlist</NavLink></li>
                  <li><NavLink to={user ? "/profile" : "/login"}>Profile</NavLink></li>
                  <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>
              ) : (
                <CategoryList />
              )}

              {/* support box */}
              <div className="border rounded border-secondary d-flex align-items-center p-2 gap-3">
                <FontAwesomeIcon icon={faHeadset} size="3x" className={NavbarSmall.headset} />
                <div className={NavbarSmall.info}>
                  <span className="d-block text-secondary">Support 24/7</span>
                  <span className="fw-bold">941 1232 467 89+</span>
                </div>
              </div>
            </Offcanvas.Body>
          </Offcanvas>
        </div>
      </Container>
    </div>
  )
}

export default NavbarSmallScreens
