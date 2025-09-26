import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Image } from 'react-bootstrap'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {faCartShopping, faEye, faHeart } from '@fortawesome/free-solid-svg-icons'
import Rating from '../Rating/Rating'
import ProductStyles from "./Product.module.css"
import { useDispatch } from 'react-redux'
import { addToCart } from '../../rtk/Slices/cart-slice'
import { addProduct } from '../../rtk/Slices/whishlist-slice'
function Product({product}) {
    const user = JSON.parse(localStorage.getItem("user"));
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const handleAddToCart = (product) =>{
         if(user){
            dispatch(addToCart({
            userId : user.id,
            product : {
            id : product.id,
            name : product.title,
            image : product.images[0],
            price : product.price,
            amount : 1,
            category : product.category.slug
                                
            }
            }))
         }else{
            navigate("/login", { state: { from: location.pathname } });
         }
    }
    const handleAddToWishlist = (product) =>{
        if(user){
            dispatch(addProduct({
                userId : user.id,
            product : {
            id : product.id,
            name : product.title,
            image : product.images[0],
            price : product.price,
            amount : 1,
            category : product.category.slug
            }
            }))
        }else{
            navigate("/login", { state: { from: location.pathname } });

        }
    }
  return (
    <>
        <div className={ProductStyles.product} data-sale={`${product.sale_amount}%`}>
                            <Image src={product.images[0]} fluid/>
                            <div>
                                <button onClick={() => handleAddToWishlist(product)}><FontAwesomeIcon icon={faHeart}/></button>
                                <Link to={`/shop/${product.category.slug}/${product.id}`}><FontAwesomeIcon icon={faEye}/></Link>
                            </div>
                            <button 
                                className={ProductStyles.halfCircleBtn}
                                onClick={() => handleAddToCart(product)}
                                >
                                <FontAwesomeIcon icon={faCartShopping}/>
                                <p>Add to Cart</p>
                            </button>
                        </div>
                            <div className={ProductStyles.productInfo}>
                                <div className='d-flex justify-content-between'>
                                    <div className='d-flex gap-2 align-items-center '>
                                        <Rating rate = {product.rate}/>
                                        <span className='text-secondary'>({product.numbervotes})</span>
                                    </div>
                                        <del className={ProductStyles.price}>${Math.ceil(product.price / (1 - product.sale_amount / 100))}.00</del>
                                </div>
                                    <div className='d-flex justify-content-between gap-4'>
                                        <h6 className='lh-base'>{product.title}</h6>
                                        <span>${product.price}.00</span>
                                    </div>
     </div>
    </>
  )
}

export default Product
