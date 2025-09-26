import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBahai } from "@fortawesome/free-solid-svg-icons";
import InfintySliderStyles from "./InfintySlider.module.css";
import "./Styles.css";

const InfiniteSlider = () => {
  const sliderItems = [
    { id: 1, text: "Men" },
    { id: 2, text: "Jeans" },
    { id: 3, text: "Women" },
    { id: 4, text: "Blazer" },
    { id: 5, text: "Shirts" },
    { id: 6, text: "Jeans" },
    { id: 7, text: "Fruits" },
    { id: 8, text: "Vegetable" },
    { id: 9, text: "Children" },
    { id: 10, text: "Mobiles" },
    { id: 11, text: "Laptops" },
  ];

  const repeatedItems = [...sliderItems, ...sliderItems];

  return (
    <div className={InfintySliderStyles.slider}>
      <div className={InfintySliderStyles.track}>
        {repeatedItems.map((item, index) => (
          <div key={`${item.id}-${index}`} className={InfintySliderStyles.item}>
            <span>{item.text}</span>
            <FontAwesomeIcon icon={faBahai} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteSlider;
