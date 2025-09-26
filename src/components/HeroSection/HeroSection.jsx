import React from 'react'
import HeroSectionStyles from "./HeroSection.module.css"
import { Col, Container, Image , Row } from 'react-bootstrap'
import heroImage from "../../assets/images/hero-img.jpg"
import heroBg from "../../assets/images/hero-bg.png"
import wave from "../../assets/images/wave.png"
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import ShopNow from '../ShopNow/ShopNow'
function HeroSection() {
  return (
     <Swiper className={`mySwiper ${HeroSectionStyles.hero}`}
  pagination={{
    clickable: true,
  }}
  modules={[Pagination]}
  breakpoints={{
    0: { // mobile-first
      direction: 'horizontal',
    },
    992: { // md screen and up
      direction: 'vertical',
    },
  }}
>
        <SwiperSlide className={HeroSectionStyles.slide}>
          <Container >
            <Row className='align-items-center mt-5 mt-lg-0'>
              <Col lg={6}>
                <div className={HeroSectionStyles.heroText}>
                  <p>Best for your categories</p>
                  <h1>
                      Exclusive Collection in
                      <br/>
                      <span className={HeroSectionStyles.online}>Our Online </span>
                      Store
                  </h1>
                  <p className='mt-4 '>Discover our exclusive collection available only in our online store. Shop now for unique and premium items that you won't find anywhere else.</p>
                </div>
                <div className={`${HeroSectionStyles.shop} d-flex flex-column flex-lg-row gap-x-5 align-items-center`}>
                  <span >$   140.00</span>
                  <Image src={wave} alt='wave'/>
                  <ShopNow/>
                </div>
              </Col>
              <Col lg={6} className={HeroSectionStyles.heroImages}>
                <Image src={heroImage} />
                <Image src={heroBg} />
              </Col>
            </Row>
          </Container>
        </SwiperSlide>
        <SwiperSlide className={HeroSectionStyles.slide}>
          <Container >
            <Row className='align-items-center mt-5 mt-lg-0'>
              <Col lg={6}>
                <div className={HeroSectionStyles.heroText}>
                  <p>Best for your categories</p>
                  <h1>
                      Exclusive Collection in
                      <br/>
                      <span className={HeroSectionStyles.online}>Our Online </span>
                      Store
                  </h1>
                  <p className='mt-4 '>Discover our exclusive collection available only in our online store. Shop now for unique and premium items that you won't find anywhere else.</p>
                </div>
                <div className={`${HeroSectionStyles.shop} d-flex flex-column flex-lg-row gap-x-5 align-items-center`}>
                  <span >$   140.00</span>
                  <Image src={wave} alt='wave'/>
                  <ShopNow/>
                </div>
              </Col>
              <Col lg={6} className={HeroSectionStyles.heroImages}>
                <Image src={heroImage} />
                <Image src={heroBg} />
              </Col>
            </Row>
          </Container>
        </SwiperSlide>
        <SwiperSlide className={HeroSectionStyles.slide}>
          <Container >
            <Row className='align-items-center mt-5 mt-lg-0'>
              <Col lg={6}>
                <div className={HeroSectionStyles.heroText}>
                  <p>Best for your categories</p>
                  <h1>
                      Exclusive Collection in
                      <br/>
                      <span className={HeroSectionStyles.online}>Our Online </span>
                      Store
                  </h1>
                  <p className='mt-4 '>Discover our exclusive collection available only in our online store. Shop now for unique and premium items that you won't find anywhere else.</p>
                </div>
                <div className={`${HeroSectionStyles.shop} d-flex flex-column flex-lg-row gap-x-5 align-items-center`}>
                  <span >$   140.00</span>
                  <Image src={wave} alt='wave'/>
                  <Link>Shop Now</Link>
                </div>
              </Col>
              <Col lg={6} className={HeroSectionStyles.heroImages}>
                <Image src={heroImage} />
                <Image src={heroBg} />
              </Col>
            </Row>
          </Container>
        </SwiperSlide>
      </Swiper>
  )
}

export default HeroSection
