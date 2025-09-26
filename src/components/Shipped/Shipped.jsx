import React, { useEffect , useState } from 'react'
import ShippedStyles from "./Shipped.module.css"
import { useDispatch, useSelector } from 'react-redux'
import { getOrder } from '../../rtk/Slices/orders-slice';
import Orders from '../Orders/Orders';

function Shipped() {
    const {id} = JSON.parse(localStorage.getItem("user"));
    const {order} = useSelector(state => state.order);
    const [newOrders , setNewOrders]= useState([]);
    const dispatch = useDispatch();
    useEffect(() => {
      dispatch(getOrder(id))
    }, [])
     useEffect(() => {
      if (order) {
        const now = new Date();
    
        const tenDaysAgo = new Date();
        tenDaysAgo.setDate(now.getDate() - 10);
    
        const newO = order.list.filter(o => new Date(o.date) > tenDaysAgo);
    
        setNewOrders(newO);
      }
    }, [order]);
  if(!order) return null;
  return (
    <div className={ShippedStyles.orders}>
      <Orders orders ={newOrders}/>
    </div>
  )
}

export default Shipped
