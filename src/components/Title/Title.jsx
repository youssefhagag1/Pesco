import React from 'react'
import TitleStyles from "./Title.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGalacticSenate } from '@fortawesome/free-brands-svg-icons'
import { useManualIntersection } from '../../Hooks/useManualIntersection';
function Title({title , center}) {

  const [ref, isIntersecting] = useManualIntersection(50);
  return (
    <div ref={ref} className={ ` ${isIntersecting ? TitleStyles.getFromLeft : TitleStyles.moveLeft} `}>
    <FontAwesomeIcon icon={faGalacticSenate}/>
      <span className={TitleStyles.title}>{title}</span>
      {center && <FontAwesomeIcon icon={faGalacticSenate}/> }
    </div>
  )
}

export default Title
