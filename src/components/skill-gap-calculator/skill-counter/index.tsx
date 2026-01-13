import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
// import CountUp from 'react-countup';
import styles from './skillCounter.module.scss';
import CountUp from 'react-countup';
import useAnimateSections from '@/hooks/ScrollAnimate';
import { skillCounterProps } from '@/type/skillgapinterface';


const SkillCounter : React.FC<skillCounterProps>  = ({heading, cards}) => {

    //gsap text loading animation script
    const animations = [
        {
        selector: ".skill-gsap-element",
        yOffset: 100,
        duration: 1.5,
        delay: 0.8,
        }
    ];

    useAnimateSections(animations);

  return (
        <section className={`${styles.skillCounter} secPad position-relative skill-gsap-element`}>
            <div className="rightgradient"></div>
            <div className="leftgradient"></div>
            <Container>
                <h3 className='text-center'>{heading}</h3>
                <Row>
                    {
                        cards.map((counterData, index) => <>
                            <Col key={index} md={6} lg={3} className='mb-md-0 pb-md-0 mb-4 pb-3' >
                                <h4>
                                    <CountUp
                                         end={counterData.nums_counts} enableScrollSpy={true} scrollSpyOnce={true} scrollSpyDelay={500} separator=''
                                    />
                                     {counterData.number_sufix}
                                </h4>
                                <p>{counterData.counts_title}</p>
                            </Col>
                        </>
                       )
                    }
                </Row>
            </Container>
        </section>
    
    )
}

export default SkillCounter;