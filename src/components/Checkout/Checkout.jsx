import React, { useEffect, useState } from 'react'
import CheckoutStyles from "./Checkout.module.css"
import Background from '../Background/Background'
import { Col, Container, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart, fetchCart } from '../../rtk/Slices/cart-slice'
import { getSubTotal, getTaxes, getShipping } from '../../utils/cartUtils'
import { addOrder } from '../../rtk/Slices/orders-slice'
import Swal from 'sweetalert2'

function Checkout() {
  const { cart } = useSelector(state => state.cart);
  const {order} = useSelector(state => state.order)
  const dispatch = useDispatch();
  const { id } = JSON.parse(localStorage.getItem("user"));
  const [shipping, setShipping] = useState(0);

  const [orderPlaced, setOrderPlaced] = useState(false);

  const [billing, setBilling] = useState({
    fname: "",
    lname: "",
    company: "",
    country: "",
    zip: "",
    town: "",
    street: "",
    phone: "",
    email: "",
    notes: "",
    payment: "" 
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setBilling(prev => ({ ...prev, [id]: value }));
  };

  const handlePaymentChange = (e) => {
    setBilling(prev => ({ ...prev, payment: e.target.value }));
  };

  useEffect(() => {
    dispatch(fetchCart(Number(id)))
  }, [])

  useEffect(() => {
    if (cart?.products?.length > 0) {
      getShipping().then(cost => setShipping(cost));
    }
  }, [cart]);

useEffect(() => {
  if (order && orderPlaced) {
   Swal.fire({
  title: "The order will be shipped to you within 10 days.",
  icon: "success",
  iconColor: "#F7941F",      
  confirmButtonColor: "#13172B", 
  draggable: true
});

    setOrderPlaced(false); 
  }
}, [orderPlaced]);

const handleOrder = () => {
  const orderData = {
    userId: cart.userId,
    userInfo: billing,
    products: cart.products
  };
  dispatch(addOrder(orderData));
  dispatch(clearCart(cart.id));
  setOrderPlaced(true); 
};

  if (!cart?.products ) return null;

  return (
    <div>
      <Background name={"Checkout"} path={["Home", "checkout"]} />
      <Container>
        <Row className='mb-5 gy-5'>
          <Col lg={7}>
            <h2 className='mb-5'>Billing details</h2>
            <form action="" className={CheckoutStyles.form}>
              {/* First & Last Name */}
              <div className='d-flex gap-4 flex-column flex-md-row mb-4'>
                <div className='flex-grow-1'>
                  <label htmlFor="fname" className='mb-2 fw-bold'>First Name <span className='text-danger'>*</span></label>
                  <input
                    type="text"
                    id="fname"
                    placeholder='Ex: Mohamed'
                    className='w-100 p-3 rounded-2'
                    value={billing.fname}
                    onChange={handleChange}
                  />
                </div>
                <div className='flex-grow-1'>
                  <label htmlFor="lname" className='mb-2 fw-bold'>Last Name <span className='text-danger'>*</span></label>
                  <input
                    type="text"
                    id="lname"
                    placeholder='Ex: Ahmed'
                    className='w-100 p-3 rounded-2'
                    value={billing.lname}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Company */}
              <div className='mb-4'>
                <label htmlFor="company" className='fw-bold mb-2'>Company Name <span>(optional)</span></label>
                <input
                  type="text"
                  id="company"
                  placeholder='Ex: Elhamd'
                  className='w-100 p-3 rounded-2'
                  value={billing.company}
                  onChange={handleChange}
                />
              </div>

              {/* Country */}
              <div className='mb-4'>
                <label htmlFor="country" className='fw-bold mb-2'>Country / Region <span className='text-danger'>*</span></label>
                <input
                  type="text"
                  id="country"
                  placeholder='Ex: Egypt'
                  className='w-100 p-3 rounded-2'
                  value={billing.country}
                  onChange={handleChange}
                />
              </div>

              {/* Zip & Town */}
              <div className='d-flex gap-4 flex-column flex-md-row mb-4'>
                <div className='flex-grow-1'>
                  <label htmlFor="zip" className='mb-2 fw-bold'>Postcode / Zip <span className='text-danger'>*</span></label>
                  <input
                    type="text"
                    id="zip"
                    placeholder='Ex: WC2N 5DU'
                    className='w-100 p-3 rounded-2'
                    value={billing.zip}
                    onChange={handleChange}
                  />
                </div>
                <div className='flex-grow-1'>
                  <label htmlFor="town" className='mb-2 fw-bold'>Town / City <span className='text-danger'>*</span></label>
                  <input
                    type="text"
                    id="town"
                    placeholder='Ex: Cairo'
                    className='w-100 p-3 rounded-2'
                    value={billing.town}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Street */}
              <div className='mb-4'>
                <label htmlFor="street" className='fw-bold mb-2'>Street address <span className='text-danger'>*</span></label>
                <input
                  type="text"
                  id="street"
                  placeholder='Ex: 123 Khalid Ibn Elwalid'
                  className='w-100 p-3 rounded-2'
                  value={billing.street}
                  onChange={handleChange}
                />
              </div>

              {/* Phone & Email */}
              <div className='d-flex gap-4 flex-column flex-md-row mb-4'>
                <div className='flex-grow-1'>
                  <label htmlFor="phone" className='mb-2 fw-bold'>Phone Number <span className='text-danger'>*</span></label>
                  <input
                    type="text"
                    id="phone"
                    placeholder='Ex: +1 (555) 123-4567'
                    className='w-100 p-3 rounded-2'
                    value={billing.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className='flex-grow-1'>
                  <label htmlFor="email" className='mb-2 fw-bold'>Email Address <span className='text-danger'>*</span></label>
                  <input
                    type="text"
                    id="email"
                    placeholder='Ex: youssef@gmail.com'
                    className='w-100 p-3 rounded-2'
                    value={billing.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className='mb-2 fw-bold'>Order Notes <span>(optional)</span></label>
                <textarea
                  id="notes"
                  placeholder='e.g. special notes for delivery'
                  className='w-100 p-3 rounded-2'
                  value={billing.notes}
                  onChange={handleChange}
                ></textarea>
              </div>
            </form>
          </Col>

          <Col lg={5}>
            <h2 className='mb-5'>Products details</h2>
            {/* Cart Summary */}
            <div className='mb-3 fw-bold border-bottom pb-3 d-flex justify-content-between'>
              <span>Product</span>
              <span>Subtotal</span>
            </div>
            <div className='mb-3'>
              {cart?.products.map((product, idx) => (
                <div key={idx} className='d-flex justify-content-between mb-2'>
                  <div>
                    <span className='text-secondary'>{product.name}</span>
                    <span className='text-danger'> x{product.amount}</span>
                  </div>
                  <span className='text-secondary'>${product.price * product.amount}.00</span>
                </div>
              ))}
            </div>

            <div className='mb-3 fw-bold border-bottom pb-3 d-flex justify-content-between'>
              <span>Subtotal</span>
              <span>${getSubTotal(cart.products)}</span>
            </div>
            <div className='mb-3 fw-bold border-bottom pb-3 d-flex justify-content-between'>
              <span>Taxes</span>
              <span>${getTaxes(cart.products)}</span>
            </div>
            <div className='mb-3 fw-bold border-bottom pb-3 d-flex justify-content-between'>
              <span>Shipping</span>
              <span>${shipping}</span>
            </div>
            <div className='mb-3 fw-bold pb-3 d-flex justify-content-between'>
              <span>Total</span>
              <span>${(parseFloat(shipping) + parseFloat(getSubTotal(cart.products)) + parseFloat(getTaxes(cart.products))).toFixed(2)}</span>
            </div>

            {/* Payment Methods */}
            <div className='mt-4'>
              <h2>Payments Method</h2>
              <form>
                <div className={`my-4 d-flex align-items-center gap-2 p-3 bg-white ${CheckoutStyles.payment}`}>
                  <input
                    type="radio"
                    value="visa"
                    name="payment"
                    id="visa"
                    checked={billing.payment === "visa"}
                    onChange={handlePaymentChange}
                  />
                  <label htmlFor="visa">Visa On Delivery</label>
                </div>
                <div className={`my-4 d-flex align-items-center gap-2 p-3 bg-white ${CheckoutStyles.payment}`}>
                  <input
                    type="radio"
                    value="cash"
                    name="payment"
                    id="cash"
                    checked={billing.payment === "cash"}
                    onChange={handlePaymentChange}
                  />
                  <label htmlFor="cash">Cash On Delivery</label>
                </div>
              </form>
            </div>

            <button
            onClick={handleOrder}
            className={`${CheckoutStyles.order} rounded-pill px-4 py-2`}>
              Place Order
            </button>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Checkout
