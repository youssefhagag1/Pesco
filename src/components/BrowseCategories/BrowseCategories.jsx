import React, { useEffect, useRef, useState } from 'react';
import BrowseCategoriesStyles from "./BrowseCategories.module.css";
import Title from '../Title/Title';
import Subtitle from '../Subtitle/Subtitle';
import { Container, Image } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Link } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../rtk/Slices/categories-slice';
import { useManualIntersection } from '../../Hooks/useManualIntersection';



function BrowseCategories() {
  const [ref, isIntersecting] = useManualIntersection(0);
  const dispatch = useDispatch();
  const categories = useSelector(state => state.categories);
  useEffect(() => {
    dispatch(fetchCategories())
  } , [])
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className={`${BrowseCategoriesStyles.categories} overflow-hidden`}>
      <Container>
        <div className='d-flex justify-content-md-between flex-column flex-md-row'>
          <div className='text-center text-md-start'>
            <Title title="Categories"/>
            <Subtitle subtitle="Browse Top Category" />
          </div>
          <div ref={ref} className={`d-flex gap-4 ms-auto mt-4 ${isIntersecting ? BrowseCategoriesStyles.getFromRight : BrowseCategoriesStyles.moveRight}`}>
            <div 
              className={BrowseCategoriesStyles.rightArrow} 
              onClick={() => swiperRef.current.slideNext()}
            >
              <FontAwesomeIcon icon={faArrowRight}/>
            </div>
            <div 
              className={BrowseCategoriesStyles.leftArrow} 
              onClick={() => swiperRef.current.slidePrev()}
            >
              <FontAwesomeIcon icon={faArrowLeft}/>
            </div>
          </div>
        </div>
      

      <Swiper
        loop={true}
        spaceBetween={50}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        ref={ref}
        className={` ${BrowseCategoriesStyles.swiper}  ${isIntersecting ? BrowseCategoriesStyles.getFromBottom : BrowseCategoriesStyles.moveBottom}`}
        breakpoints={{
          1200: { slidesPerView: 4 },
          992: { slidesPerView: 3 },
          768: { slidesPerView: 2 },
          0: { slidesPerView: 1 },
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        speed={800}
      >
      {categories.map((cat, idx) => {
  const slidesPerView = window.innerWidth >= 1200 ? 4
                      : window.innerWidth >= 992 ? 3
                      : window.innerWidth >= 768 ? 2
                      : 1;

  let isActive = false;

  if (swiperRef.current) {
    const visibleSlides = swiperRef.current.slides.slice(
      swiperRef.current.activeIndex,
      swiperRef.current.activeIndex + slidesPerView - 1
    );

    isActive = visibleSlides.some(slide => slide.dataset?.swiperSlideIndex == idx) &&
               idx !== visibleSlides[visibleSlides.length - 1]?.dataset?.swiperSlideIndex;
  } else {
    isActive = idx < slidesPerView - 1; 
  }

  return (
    <SwiperSlide 
      key={idx} 
      data-swiper-slide-index={idx}
      className={`${BrowseCategoriesStyles.category} ${isActive ? BrowseCategoriesStyles.active : ''}`}
    >
      <Link to={`/shop/${cat.slug}`}>
        <Image fluid src={cat.image} alt="category"/>
        <h6>{cat.name}</h6>
      </Link>
    </SwiperSlide>
  );
})}

      </Swiper>
</Container>
    </div>
  );
}

export default BrowseCategories;
