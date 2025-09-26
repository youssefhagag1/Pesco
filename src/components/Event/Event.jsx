import React, { useEffect, useRef, useState } from 'react'
import EventStyles from "./Event.module.css"
import {  Container , Image,  } from 'react-bootstrap'
import event from "../../assets/images/event.png"
import {faTags } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import ShopNow from '../ShopNow/ShopNow'
import { useManualIntersection } from '../../Hooks/useManualIntersection'
function Event() {
   const [time, setTime] = useState(null);
  const [ref, isIntersecting] = useManualIntersection(0);
  
  const daysRef = useRef();
  const hoursRef = useRef();
  const minsRef = useRef();
  const secsRef = useRef();

  useEffect(() => {
    const now = new Date();
    const target = new Date();
    target.setDate(now.getDate() + 180);
    setTime(target.getTime());

    const interval = setInterval(() => {
      const diff = target.getTime() - new Date().getTime();
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysRef.current.textContent = days;
      hoursRef.current.textContent = hours;
      minsRef.current.textContent = mins;
      secsRef.current.textContent = secs;
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div ref={ref}
                className={`${EventStyles.event} ${isIntersecting ? EventStyles.getFromBottom : EventStyles.moveBottom}`}>
      <Container>
            <div className='d-flex position-relative  justify-content-center justify-content-xl-between gap-5 align-items-center'>
                <div className={EventStyles.info}>
                    <div className='d-flex align-items-center justify-content-center justify-content-xl-start'>
                        <FontAwesomeIcon icon={faTags}/>
                        <p>Deal of the Week</p>
                    </div>
                    <div className={`${EventStyles.mainText} text-center text-xl-start`}>
                        <p>Hurry Up! Offer ends in.</p>
                        <p>Get <span>UP TO 80% OFF</span></p>
                    </div>
                    <div className={EventStyles.date}>
                        <div>
                            <span ref={daysRef}></span>
                            <span>Days</span>
                        </div>
                        <div>
                            <span ref={hoursRef}></span>
                            <span>hours</span>
                        </div>
                        <div>
                            <span ref={minsRef}></span>
                            <span>Min</span>
                        </div>
                        <div>
                            <span ref={secsRef}></span>
                            <span>Secs</span>
                        </div>
                    </div>
                    <div className='d-flex justify-content-center justify-content-xl-start'>
                        <ShopNow/>
                    </div>
                </div>
                <Image src={event}  className={`d-none d-xl-block ${EventStyles.eventImage}`}/>
            </div>
      </Container>
    </div>
  )
}

export default Event
