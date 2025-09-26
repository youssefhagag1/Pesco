import React from 'react';
import RatingStyles from "./Rating.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

function Rating({ rate }) {
  if(Array.isArray(rate)){
    rate = rate.reduce((prev , currect) => prev + currect) / rate.length
  }
  let stars = [];
  let fraction = rate - Math.floor(rate);
  let arr = new Array(Math.floor(rate)).fill(100);
  arr.push(parseInt(fraction * 100));

  for (let i = 0; i < 5; i++) {
    stars.push(
      <span
        key={i}
        className={RatingStyles.star}
        style={{ '--fill': `${arr[i] || 0}%` }}
      >
        <FontAwesomeIcon icon={faStar} />
      </span>
    );
  }

  return <div className={RatingStyles.stars}>{stars}</div>;
}

export default Rating;

