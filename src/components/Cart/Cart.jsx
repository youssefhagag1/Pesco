import React, { useEffect, useState } from 'react'
import CartStyles from "./Cart.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMoneyBill, faMoneyBillWave, faShirt, faXmark } from '@fortawesome/free-solid-svg-icons'
import { faEye } from '@fortawesome/free-regular-svg-icons'
import { Container , Image , Row , Col} from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import Background from "../Background/Background"
import { useDispatch, useSelector } from 'react-redux'
import { clearCart, deleteProduct, fetchCart, updateAmount } from '../../rtk/Slices/cart-slice'
import { getSubTotal, getTaxes, getShipping } from '../../utils/cartUtils'

function Cart() {
  const { id } = JSON.parse(localStorage.getItem("user"))
  const { cart } = useSelector(state => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const [shipping, setShipping] = useState(0);

useEffect(() => {
  if (cart?.products?.length > 0) {
    getShipping().then(cost => setShipping(cost));
  }
}, [cart]);
  useEffect(() => {
    dispatch(fetchCart(Number(id)))
  }, [dispatch, id ])



  return (
    <>
      <Background name={"Cart"} path={["home" , "Cart"]}/>
      <div className='mb-5 px-3 p-md-0'>
        <Container className={`${CartStyles.container} g-0 overflow-x-auto`}>
          <h2>Total Cart Item : {cart?.products?.length ||0}</h2>
         {
          cart?.products?.length > 0 &&  
          <Row className='gx-0  mt-4'>
            <Col xl={8}>
               <div className={CartStyles.tableWrapper}>
                   <table className={`${CartStyles.products} align-middle`}>
                <thead>
                  <tr>
                    <th>
                      <span><FontAwesomeIcon icon={faShirt}/></span>
                      <span>Products Details</span>
                    </th>
                    <th>
                      <span><FontAwesomeIcon icon={faMoneyBill}/></span>
                      <span>Price</span>
                    </th>
                    <th>
                      <span><FontAwesomeIcon icon={faEye}/></span>
                      <span>Quantity</span>
                    </th>
                    <th>
                      <span><FontAwesomeIcon icon={faMoneyBillWave}/></span>
                      <span>Total</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cart.products.map(product => (
                    <tr key={product.id}>
                      <td className={CartStyles.details} onClick={() => navigate(`/shop/${product.category}/${product.id}`)}>
                        <Image fluid src={product.image} alt={product.name} />
                        <span>{product.name}</span>
                      </td>
                      <td>${product.price}</td>
                      <td>
                        <div className='d-flex justify-content-center align-items-center gap-2'>
                          <div className={CartStyles.amount}>
                            <span onClick={() => dispatch(updateAmount({id : cart.id , productId: product.id , act:"dec"}))}>-</span>
                            <span>{product.amount}</span>
                              <span onClick={() => dispatch(updateAmount({ id: cart.id, productId: product.id, act: "inc" }))}>+</span>
                          </div>
                          <button onClick={() => dispatch(deleteProduct({ userId: id, productId: product.id }))}><FontAwesomeIcon icon={faXmark}/></button>
                        </div>
                      </td>
                      <td>${product.price * product.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
               </div>
          </Col>
            <Col xl={4} >
               <div className={`${CartStyles.total} bg-white p-4 `}>
                   <h3 className='mb-3 border-bottom pb-3'>Cart Totals</h3>
                <div className='d-flex align-items-center justify-content-between py-3 border-bottom '>
                  <h5>Subtotal</h5>
                  <span>${getSubTotal(cart.products)}</span>
                </div>
                <div className='d-flex align-items-center justify-content-between py-3 border-bottom my-2'>
                  <h5>Taxes</h5>
                  <span>${getTaxes(cart.products)}</span>
                </div>
                <div className='d-flex align-items-center border-bottom  justify-content-between py-3 '>
                  <h5>Shipping</h5>
                  <span>${shipping}</span>
                </div>
                <div className='d-flex align-items-center border-bottom  justify-content-between py-3 mb-3 '>
                  <h5>Total</h5>
                  <span>${(getSubTotal(cart.products) + Number(getTaxes(cart.products)) +  Number(shipping)).toFixed(2)}</span>
                </div>
                <Link className={`${CartStyles.proceed} mt-4`} to={'/cart/checkout'}>Proceed to checkout</Link>
               </div>
                
            </Col>
          </Row>
         }
        </Container>

        <Container className={`g-0 mt-5 ${CartStyles.actions}`}>
          <Link to={"/shop"}>Continue Shopping</Link>
         {cart?.products?.length > 0 && <button onClick={() => dispatch(clearCart(cart.id))}>Clear Cart</button>} 
        </Container>
      </div>
    </>
  )
}

export default Cart
