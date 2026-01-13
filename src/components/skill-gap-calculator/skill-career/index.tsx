import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';
import { CareerDreamProps } from '@/type/skillgapinterface';
import styles from './career.module.scss'
import useAnimateSections from '@/hooks/ScrollAnimate';

const SkillCareer : React.FC<CareerDreamProps> = ({title, image, sub_title, cta_link_text, cta_url}) => {
     //gsap text loading animation script
     const animations = [
        {
        selector: ".career-gsap-element",
        yOffset: 100,
        duration: 2,
        delay: 0.8,
        }
    ];

    useAnimateSections(animations);
    
  return (
    <section className={`${styles.skillCareers} secPad position-relative `}>
        <div className='rightgradient'></div>
        <Container className='tertiary-container career-gsap-element'>
            <div className={`${styles.skillDreamCard}`}>
                <Row>
                    <Col md={6}>
                       <h4>{title}</h4>
                       <p>{sub_title}</p>
                       <Link className='btnView d-inline-block' href={cta_url}>{cta_link_text}</Link>
                    </Col>
                    <Col md={6}>
                       <Image className={`${styles.careerDreamImage} w-100`} width={450} height={310} src={image} alt={'career-dream-image'} />
                    </Col>
                </Row>
            </div>
        </Container>
    </section>
  )
}

export default SkillCareer;