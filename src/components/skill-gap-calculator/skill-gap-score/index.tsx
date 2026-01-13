import React from 'react'
import { Container, Row, Col} from 'react-bootstrap';
import { SkillGapScoreProps } from '@/type/skillgapinterface';
import styles from './score.module.scss';
import useAnimateSections from '@/hooks/ScrollAnimate';

const SkillGapScore : React.FC<SkillGapScoreProps> = ({heading, cards}) => {
   //gsap text loading animation script
   const animations = [
    {
      selector: ".gap-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 1,
    }
];

 useAnimateSections(animations);
 
  return (
    
    <section className={`${styles.skillGapScore} secPad`}>
        <Container>
          <div className='gap-gsap-element'>
          <h3 className='text-center'>{heading}</h3>
            <Row>
              {
                cards.map((gapItem, index)=>
                  <Col md={4} className='mb-md-4 pb-2 mb-3' key={index}>
                    <div className={`${styles.skillGapCards}`}>
                      <h4>{gapItem.title}</h4>
                      <p>{gapItem.sub_title}</p>
                    </div>
                 </Col>
                )
              }
            </Row>
          </div>
        </Container>
    </section>
  )
}

export default SkillGapScore;