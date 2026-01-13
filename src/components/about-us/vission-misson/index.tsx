import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { VisionMissionProps } from '@/type/aboutusinterface';
import styles from './vision.module.scss'
import useAnimateSections from '@/hooks/ScrollAnimate';

const VisionMission: React.FC<VisionMissionProps> = ({ items }) => {
    // console.log('Vissions', items);

    const animations = [
        {
            selector: ".vision-gsap-element",
            yOffset: 100,
            duration: 1.5,
            delay: 0.5,
        },
    ];

    useAnimateSections(animations);

    return (
        <section className='vision-gsap-element secPad'>
            <Container className='primary-container'>
                <Row>
                    {
                        items.map((vissionItems, index) => (
                            <Col md={6} key={index}>
                                <div className={`${styles.visionMission}`}>
                                    <h5>{`${vissionItems.title}`}</h5>
                                    <p>{vissionItems.subtitle}</p>
                                </div>
                            </Col>
                        ))
                    }
                </Row>
            </Container>
        </section>
    )
}

export default VisionMission;