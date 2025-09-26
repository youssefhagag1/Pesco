import React, { useEffect, useRef, useState } from 'react'
import SearchBarStyles from "./SearchBar.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {  faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../rtk/Slices/products-slice'
import { Link } from 'react-router-dom'
import NavbarSmallScreens from '../NavbarSmallScreens/NavbarSmallScreens'


function SearchBar() {
  const searchRef = useRef();
  const products = useSelector(state => state.products);
  const dispatch = useDispatch();
  const [matchedProducts , setMatchedProducts] = useState([]);
  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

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
  if(!products) return null;
  return (
      <div className={`flex-grow-1 text-center position-relative ${SearchBarStyles.bar}`}>
      <input placeholder='Enter Search Product' ref={searchRef}  onChange={(e) => handleSearch(e.target.value.trim() , products)} />
      <FontAwesomeIcon icon={faMagnifyingGlass}/>
      {
        matchedProducts.length > 0 && <div className={`position-absolute z-3 bg-white w-100 pt-3 ${SearchBarStyles.results}`}>
          {
            matchedProducts.map(product => (
              <Link className='d-block mb-2'
               to={`/shop/${product.slug}/${product.id}`}
                onClick={() => {
                  setMatchedProducts([]);
                  searchRef.current.value = "";
                }} 
               >{product.title}</Link>
            ))
          }
        </div>
      }
    </div>


  )
}

export default SearchBar
