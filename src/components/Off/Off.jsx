import React from 'react'
import OffStyles from "./Off.module.css"
import { Col, Container , Row , Image } from 'react-bootstrap'
import offImage from "../../assets/images/off.png"
import ShopNow from '../ShopNow/ShopNow'
import { useManualIntersection } from '../../Hooks/useManualIntersection'
function Off() {
    const [ref, isIntersecting] = useManualIntersection(50);
  
  return (
    <div className={`${OffStyles.off} overflow-hidden`}>
      <Container>
        <div className="d-flex gap-5 flex-wrap flex-lg-nowrap">
            <div ref={ref} className={`${OffStyles.box} ${isIntersecting ? OffStyles.getFromLeft : OffStyles.moveLeft}`}>
                <div className='d-flex align-items-center gap-5 '>
                    <div>
                        <span className='d-block fs-4 text-secondary'>Up To</span>
                        <span className='display-4 fw-bold'>50%</span>
                    </div>
                    <Image src={offImage} alt="off" className={OffStyles.offSign}/>
                </div>
                <p className={OffStyles.info}>Exclusive Kids & Adults Summer Outfits</p>
                <ShopNow/>
            </div>
            <div ref={ref} className={`${OffStyles.box} ${isIntersecting ? OffStyles.getFromRight : OffStyles.moveRight}`}>
                <div className='d-flex align-items-center gap-5 '>
                    <div>
                        <span className='d-block fs-4 text-secondary'>Up To</span>
                        <span className='display-4 fw-bold'>70%</span>
                    </div>
                    <Image src={offImage} alt="off" className={OffStyles.offSign}/>
                </div>
                <p className={OffStyles.info}>Exclusive Kids & Adults Summer Outfits</p>
                <ShopNow/>
            </div>
         
        </div>
      </Container>
    </div>
  )
}

export default Off
