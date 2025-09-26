import React from 'react'
import { faShoppingCart, faCreditCard, faBoxOpen, faTruck } from '@fortawesome/free-solid-svg-icons';
import WorkProcessStyles from "./WorkProcess.module.css"
import { Container, Row , Col } from 'react-bootstrap'
import Title from '../Title/Title'
import Subtitle from '../Subtitle/Subtitle'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useManualIntersection } from '../../Hooks/useManualIntersection';
function WorkProcess() {
          const [ref, isIntersecting] = useManualIntersection(0);
    
  return (
    <div className={`${WorkProcessStyles.workProcess} overflow-hidden`}>
      <Container >
        <div className='text-center'>
            <Title title="Work Processing" center={true}/>
            <Subtitle subtitle="How it Work processing"/>
        </div>

<Row ref={ref} className={`${WorkProcessStyles.proceses} mt-4 gy-4 ${isIntersecting ? WorkProcessStyles.getFromRight : WorkProcessStyles.moveRight}`}>
    <Col xs={12} md={6} lg={4} xl={3}>
        <div className={WorkProcessStyles.process}>
            <FontAwesomeIcon icon={faShoppingCart} size="2x" />
            <h6>Browsing & Choosing</h6>
            <p>This is where customers visit your online store, browse your products.</p>
        </div>
    </Col>
    <Col xs={12} md={6} lg={4} xl={3}>
        <div className={WorkProcessStyles.process}>
            <FontAwesomeIcon icon={faCreditCard} size="2x" />
            <h6>Checkout & Payment</h6>
            <p>Once they have picked items, customers proceed to checkout.</p>
        </div>
    </Col>
    <Col xs={12} md={6} lg={4} xl={3}>
        <div className={WorkProcessStyles.process}>
            <FontAwesomeIcon icon={faBoxOpen} size="2x" />
            <h6>Order Fulfillment</h6>
            <p>After the order is placed, it's sent to your fulfillment team.</p>
        </div>
    </Col>
    <Col xs={12} md={6} lg={4} xl={3}>
        <div className={WorkProcessStyles.process}>
            <FontAwesomeIcon icon={faTruck} size="2x" />
            <h6>Delivery to Customer</h6>
            <p>The packed order is then sent off with a shipping carrier.</p>
        </div>
    </Col>
</Row>

      </Container>
    </div>
  )
}

export default WorkProcess
