import React, { useEffect , useState } from 'react'
import OrdersHistoryStyles from "./OrdersHistory.module.css"
import { useDispatch, useSelector } from 'react-redux'
import { getOrder } from '../../rtk/Slices/orders-slice';
import Orders from '../Orders/Orders';
function OrdersHistory() {
  const {id} = JSON.parse(localStorage.getItem("user"));
  const {order} = useSelector(state => state.order);
  const [oldOrders , setOldOrders]= useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getOrder(id))
  }, [])
 useEffect(() => {
  if (order) {
    const now = new Date();

    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(now.getDate() - 10);

    const old = order.list.filter(o => new Date(o.date) < tenDaysAgo);

    setOldOrders(old);
  }
}, [order]);

  if(!order) return null;
  return (
    <div className={OrdersHistoryStyles.orders}>
      <Orders orders ={oldOrders}/>
    </div>
  )
}

export default OrdersHistory
