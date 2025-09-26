import React from 'react'
import OrdersStyles from "./Orders.module.css"
import Accordion from 'react-bootstrap/Accordion';
import { Link } from 'react-router-dom';

function Orders({orders}) {
    console.log(orders)
  return (
   <Accordion defaultActiveKey="0" className='mt-3 px-2 px-md-3 '>
      {
        orders.map((order , index) => (
        <Accordion.Item eventKey={index}>
            <Accordion.Header>
  <div className="d-flex justify-content-between w-100">
    <span>Order {index + 1}</span>
    <span className='me-4'>{order.date.split("T")[0]}</span>
  </div>
</Accordion.Header>

            <Accordion.Body>
                {
                    order.products.map(product => (
                        <Link to={`/shop/${product.category}/${product.id}`} className={`${OrdersStyles.product}  d-flex justify-content-between`}>
                            <div>
                                <span>{product.name}</span>
                                <span className='text-danger'> x{product.amount}</span>
                            </div>
                            <div>
                                <span className='text-end d-inline-block'>${product.price * product.amount}</span>
                            </div>
                        </Link>
                    ))
                }
            </Accordion.Body>
        </Accordion.Item>
        ))
      }
    </Accordion>
  )
}

export default Orders
