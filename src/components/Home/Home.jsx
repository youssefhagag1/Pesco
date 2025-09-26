import React from 'react'
import HomeStyles from "./Home.module.css";
import HeroSection from '../heroSection/HeroSection';
import InfintySlider from '../InfintySlider/InfintySlider';
import Features from '../Features/Features';
import BrowseCategories from '../BrowseCategories/BrowseCategories';
import Off from '../Off/Off';
import Collection from '../Collection/Collection';
import WorkProcess from '../WorkProcess/WorkProcess';
import Trend from '../Trend/Trend';
import Event from '../Event/Event';
function Home() {
  return (
    <div>
      <HeroSection/>
      <InfintySlider/>
      <Features/>
      <BrowseCategories/>
      <Off/>
      <Collection/>
      <WorkProcess/>
      <Trend/>
      <Event/>
    </div>
  )
}

export default Home
