import React from 'react'
import FeaturesStyles from "./Features.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCar, faHandshake, faMicrophone, faMoneyBill, faPeace } from '@fortawesome/free-solid-svg-icons'
import { Container , Row ,Col } from 'react-bootstrap'
import { useManualIntersection } from "../../Hooks/useManualIntersection"
function Features() {
    const [ref, isIntersecting] = useManualIntersection(50);
  return (
    <div className='px-3 px-xs-0'>
        <Container ref={ref} className={`${FeaturesStyles.features} ${isIntersecting ? FeaturesStyles.getFromBootom : ""}`}>
        <Row className='gy-4 justify-content-center '>
            <Col xs={12} md={6} xl={3} className={FeaturesStyles.feature}>
                <div className={FeaturesStyles.icon}>
                    <FontAwesomeIcon icon={faCar}/>
                </div>
                <div className={FeaturesStyles.text}>
                    <h5>Free Shipping</h5>
                    <p>You get your items delivered without any extra cost.</p>
                </div>
            </Col>
            <Col xs={12} md={6} xl={3} className={FeaturesStyles.feature}>
                <div className={FeaturesStyles.icon}>
                    <FontAwesomeIcon icon={faMicrophone}/>
                </div>
                <div xs={12} md={6} xl={3} className={FeaturesStyles.text}>
                    <h5>Great Support 24/7</h5>
                    <p>Our customer support team is available around the clock.</p>
                </div>
            </Col>
            <Col xs={12} md={6} xl={3} className={FeaturesStyles.feature}>
                <div className={FeaturesStyles.icon}>
                    <FontAwesomeIcon icon={faHandshake}/>
                </div>
                <div className={FeaturesStyles.text}>
                    <h5>Return Available</h5>
                    <p>Making it easy to return any items if you're not satisfied.</p>
                </div>
            </Col>
            <Col xs={12} md={6} xl={3} className={FeaturesStyles.feature}>
                <div className={FeaturesStyles.icon}>
                    <FontAwesomeIcon icon={faMoneyBill}/>
                </div>
                <div className={FeaturesStyles.text}>
                    <h5>Secure Payment</h5>
                    <p>Shop with confidence knowing that our secure. </p>
                </div>
            </Col>
        </Row>
    </Container>
    </div>
  )
}

export default Features
