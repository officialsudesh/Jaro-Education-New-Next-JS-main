import React from 'react';
// import Image from 'next/image';
import { Container } from 'react-bootstrap';
import { OurStoryProps } from '@/type/aboutusinterface';
// import Diamond from '../../../../public/images/diamond.png'
import useAnimateSections from '@/hooks/ScrollAnimate';
import styles from './ourStory.module.scss';

const AboutOurStory: React.FC<OurStoryProps> = ({ heading, events }) => {

    const animations = [
        {
            selector: ".ourStory-gsap-element",
            yOffset: 100,
            duration: 1.5,
            delay: 0.5,
        },
    ];

    useAnimateSections(animations);


    return (

        <section className={`${styles.ourStory} secPad`}>
            <Container className='primary-container'>
                <div className='ourStory-gsap-element'>
                    <h5 className='text-md-center'>{heading}</h5>
                    <div className={`${styles.ourStroyPattern}`}>
                        <div className={styles.timelineContainer}>
                            <ul className={styles.timeline}>
                                {events.map((eventItem, index) => (
                                    <li key={index} className={index % 2 === 0 ? styles.topAlign : styles.bottomAlign}>
                                        <div className={styles.yearDot}>
                                            <span>{eventItem.years}</span>
                                            {/* <Image className={styles.diamondIcon} src={Diamond} alt='diamond' /> */}
                                        </div>
                                        <div className={styles.eventBox}>
                                            <h6>{eventItem.title}</h6>
                                            <p>{eventItem.description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* for responsive 0 to 767px */}
                    <div className={`${styles.ourStoryResponsive}`}>
                        <div className={`${styles.timlineArea}`}>
                            {
                                events.map((evntsresposiveItem, index) => (
                                    <div key={index} className={styles.timelineContent}>
                                        <span>{evntsresposiveItem.years}</span>
                                        <h6>{evntsresposiveItem.title}</h6>
                                        <p>{evntsresposiveItem.description}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </Container>
        </section>


    )
}

export default AboutOurStory;
