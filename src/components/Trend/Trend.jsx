import React, { useRef } from 'react'
import TrendStyles from "./Trend.module.css"
import { Container, Image } from 'react-bootstrap'
import Title from '../Title/Title'
import Subtitle from '../Subtitle/Subtitle'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { Swiper, SwiperSlide } from 'swiper/react';
import Rating from "../Rating/Rating"
import trendingProduct1 from "../../assets/images/trending-product-1.png"
import trendingProduct2 from "../../assets/images/trending-product-2.png"
import trendingProduct3 from "../../assets/images/trending-product-3.png"
import trendingProduct4 from "../../assets/images/trending-product-4.png"
import trendingProduct5 from "../../assets/images/trending-product-5.png"
import 'swiper/css';
import { useManualIntersection } from '../../Hooks/useManualIntersection'
function Trend() {
      const [ref, isIntersecting] = useManualIntersection(0);
    
const trendingProducts = [
  {
    id: 1,
    img: trendingProduct1,
    title: "Casual Denim Jacket",
    oldPrice: 53,
    newPrice: 22,
    rating: 4,
    reviews: 80,
  },
  {
    id: 2,
    img: trendingProduct2,
    title: "Classic White Sneakers",
    oldPrice: 75,
    newPrice: 50,
    rating: 5,
    reviews: 120,
  },
  {
    id: 3,
    img: trendingProduct3,
    title: "Leather Handbag",
    oldPrice: 120,
    newPrice: 85,
    rating: 4.5,
    reviews: 95,
  },
  {
    id: 4,
    img: trendingProduct4,
    title: "Stylish Sunglasses",
    oldPrice: 40,
    newPrice: 25,
    rating: 4,
    reviews: 60,
  },
  {
    id: 5,
    img: trendingProduct5,
    title: "Sporty Smartwatch",
    oldPrice: 200,
    newPrice: 150,
    rating: 4.8,
    reviews: 150,
  },
];

    const swiperRef = useRef();
  return (
    <div className={`${TrendStyles.trend} overflow-hidden`}>
        <Container  >
            <div className='d-flex mb-5 justify-content-md-between flex-column flex-md-row'>
                    <div className='text-center text-md-start'>
                        <Title title="Trending Products" />
                        <Subtitle subtitle="What's Trending Now" />
                    </div>
                      <div ref={ref} className={`d-flex gap-4 ms-auto mt-4 ${isIntersecting ? TrendStyles.getFromRight : TrendStyles.moveRight}`}>
                        <div 
                        className={TrendStyles.rightArrow} 
                          onClick={() => swiperRef.current.slideNext()}
                        >
                        <FontAwesomeIcon icon={faArrowRight}/>
                        </div>
                        <div 
                        className={TrendStyles.leftArrow} 
                          onClick={() => swiperRef.current.slidePrev()}
                        >
                        <FontAwesomeIcon icon={faArrowLeft}/>
                        </div>
                    </div>
            </div>
            <Swiper
            ref={ref}
            className={isIntersecting ? TrendStyles.getFromBottom : TrendStyles.moveBottom}
  onSwiper={swiper => swiperRef.current = swiper}
  spaceBetween={30}
  loop={true}
  speed={1000}
  pagination={{ clickable: true }}
  breakpoints={{
    1200: { slidesPerView: 4 },
    992: { slidesPerView: 3 },
    768: { slidesPerView: 2 },
    0: { slidesPerView: 1 },
  }}
>
  {trendingProducts.map(product => (
    <SwiperSlide key={product.id} className={TrendStyles.slide}>
      <Image src={product.img} fluid />
      <div className={`${TrendStyles.slideText} d-flex justify-content-between`}>
        <div>
          <div className="d-flex align-items-center">
            <Rating rate={product.rating} />
            <span>({product.reviews})</span>
          </div>
          <p>{product.title}</p>
        </div>
        <div>
          <del className="d-block">${product.oldPrice.toFixed(2)}</del>
          <span>${product.newPrice.toFixed(2)}</span>
        </div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>

        </Container>
      
    </div>
  )
}

export default Trend
