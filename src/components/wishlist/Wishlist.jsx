import React, { useEffect } from 'react'
import WishlistStyles from "./Wishlist.module.css";
import Background from '../Background/Background';
import { Container , Image } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoneyBill, faRocket, faShirt, faTrashCan, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct, getProducts } from '../../rtk/Slices/whishlist-slice';
import { addToCart } from '../../rtk/Slices/cart-slice';
import { useNavigate } from 'react-router-dom';
function Wishlist() {
    const navigate = useNavigate();
    const {list} = useSelector(state => state.wishlist);
    const dispatch = useDispatch();
    const {id} = JSON.parse(localStorage.getItem("user"));
    useEffect(() => {
        dispatch(getProducts(Number(id)))
    } ,[])
    useEffect(() => {
        console.log(list) //null
    } ,[list])
    if(!list) return
  return (
    <div className='mb-5 '>
      <Background name={"wishlist"} path={["home" , "wishlist"]}/>
      {
        list.products.length === 0
         ? <div className={WishlistStyles.containue}>
            <span className='d-block'>Total Products : 0</span>
            <button 
            onClick={() => navigate("/shop")}
            className='px-5 py-2 rounded-pill border-0 text-white'>Continue Shopping</button>
         </div>
         : <div  className={`container-lg  ${WishlistStyles.container}`}>
                    <table className={WishlistStyles.products}>
                            <thead>
                                <tr>
                                    <th>
                                        <span><FontAwesomeIcon icon={faShirt}/></span>
                                        <span className='ms-2'>Products Details</span>
                                    </th>
                                    <th className='text-center'>
                                        <span><FontAwesomeIcon icon={faMoneyBill}/></span>
                                        <span className='ms-2'>Unit Price</span>
                                    </th>
                                    <th className='text-center'>
                                        <span><FontAwesomeIcon icon={faRocket}/></span>
                                        <span className='ms-2'>Action</span>
                                    </th>
                                    <th className='float-end'>
                                        <span><FontAwesomeIcon icon={faTrashCan}/></span>
                                        <span className='ms-2'>Remove</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    list.products.map(product => (
                                        <tr>
                                            <td className={WishlistStyles.info} onClick={() => navigate(`/shop/${product.category}/${product.id}`) }>
                                            <Image src={product.image} />
                                            <span className='ms-4'>{product.name}</span>
                                            </td>
                                            <td className='text-center'>${product.price}</td>
                                            <td className='text-center'>
                                                <button className='rounded-pill py-2 px-4 border-0 text-white' onClick={() => {
                                                    dispatch(addToCart({userId : id , product }))
                                                    dispatch(deleteProduct({userId : id , productId : product.id}))
                                                }}>Add to Cart</button>
                                            </td>
                                            <td className=''>
                                                <span
                                                onClick={() => dispatch(deleteProduct({userId : id , productId : product.id}))}
                                                className={WishlistStyles.remove}>
                                                    <FontAwesomeIcon icon={faXmark}/>
                                                </span>
                                            </td>
                                        </tr>

                                    ))
                                }
                            </tbody>
                    </table>
      </div>
      }
    </div>
  )
}

export default Wishlist
