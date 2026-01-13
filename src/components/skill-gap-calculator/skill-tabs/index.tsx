import React from 'react';
import Image from 'next/image'
import { Container, Col, Nav, Row, Tab } from 'react-bootstrap';
import { SkillTabProps } from '@/type/skillgapinterface';
import styles from './score.module.scss';
import useAnimateSections from '@/hooks/ScrollAnimate';

const SkillTabs : React.FC<SkillTabProps> = ({cards}) => {

    //gsap text loading animation script
    const animations = [
        {
        selector: ".score-gsap-element",
        yOffset: 100,
        duration: 2,
        delay: 1,
        }
    ];

    useAnimateSections(animations);
    
  return (

    <section className={`${styles.skillTabs} position-relative secPad `}>
        <div className='leftgradient'></div>
        <div className='rightgradient'></div>
        <Container className={`${styles.skillContainer}`}> 
            <div className='score-gsap-element'>
                <Tab.Container id="left-tabs-example" defaultActiveKey="first0">
                    <Row className='align-items-center'>
                        <Col sm={6}>
                                <Tab.Content>
                                    {cards.map((card, index) => (
                                        <Tab.Pane  key={index} eventKey={`first${index}`}>
                                            <Image width={610} height={532} src={card.image} alt={'icon'}/>
                                        </Tab.Pane>
                                    ))}
                                </Tab.Content>
                        </Col>
                        <Col sm={6}>
                            <Nav className="flex-column mt-4 pt-3 mt-md-0 pt-md-0">
                                {cards.map((card, index) => (
                                    <Nav.Item key={index} className={styles.skillItem}>
                                        <Nav.Link eventKey={`first${index}`} className={styles.skillLink}>
                                        <div className={styles.skillCard}>
                                                <span>{index + 1}</span>
                                                <div className={styles.skillContent}>
                                                    <h6>{card.title}</h6>
                                                    <p>{card.sub_title}</p>
                                                </div>
                                            </div>
                                        </Nav.Link>
                                    </Nav.Item>
                                ))}
                            </Nav>
                        </Col>
                    </Row>
                </Tab.Container>
            </div>

        </Container>
    </section>
    
  )
}

export default SkillTabs;