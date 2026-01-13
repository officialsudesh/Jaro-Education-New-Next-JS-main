import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import styles from './higher-eduaction.module.scss'
import Link from 'next/link'
import Image from "next/image";
import { HighereducationsProps } from '@/type/in-demand-course';
import useAnimateSections from '@/hooks/ScrollAnimate';

const Highereducations:React.FC <HighereducationsProps> = ({heading, description, image, cta_link_text,cta_url }) => {

    const animations = [
        {
          selector: ".higherr-element",
          yOffset: 100,
          duration: 1.3,
          delay: 0.5,
        },
      ];
    
    useAnimateSections(animations);

  return (
    <Container>
        <div className={`${styles.higher_edcation} secPad higherr-element`}>
            <Row>
                <Col md={7}>
                    <h2>{heading}</h2>
                    <p>{description}</p>
                    <div className='pt-3'><Link className={`${styles.enroll_btn} text-white`} href={cta_url}>{cta_link_text}</Link></div>
                </Col>
                <Col md={5}>
                    <div><Image className='w-100 pt-md-0 pb-md-0 pb-4 mb-md-0 mb-md-3' src={image} width={100} height={100} alt="Arrow" /></div>
                </Col>
            </Row>
        </div>
    </Container>
  )
}

export default Highereducations
