import React from 'react'
import SubtitleStyls from "./Subtitle.module.css"
import { useManualIntersection } from '../../Hooks/useManualIntersection';
function Subtitle({subtitle}) {
  const [ref, isIntersecting] = useManualIntersection(50);
  return (
    <h2 ref={ref} className={`${SubtitleStyls.subtitle} ${isIntersecting ? SubtitleStyls.getFromLeft : SubtitleStyls.moveLeft}`}>
      {subtitle}
    </h2>
  )
}

export default Subtitle
