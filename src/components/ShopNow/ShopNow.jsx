import React from 'react'
import ShopNowStyles from "./ShopNow.module.css"
import { Link } from 'react-router-dom'

function ShopNow() {
  return (
<Link className={ShopNowStyles.shop}>Shop Now</Link>
  )
}

export default ShopNow
