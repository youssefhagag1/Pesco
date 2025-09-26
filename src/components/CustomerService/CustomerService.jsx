import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeadset } from '@fortawesome/free-solid-svg-icons'
import CustomerServiceStyles from "./CustomerService.module.css"
function CustomerService() {
  return (
    <div className='d-flex gap-2 align-items-center'>
      <div className={CustomerServiceStyles.info}>
        <span className='d-block text-end text-secondary '>Support 24/7 </span>
        <span className='fw-bold '>941 1232 467 89+</span>
      </div>
      <FontAwesomeIcon icon={faHeadset} size='3x' className={CustomerServiceStyles.headset}/>
    </div>
  )
}

export default CustomerService
