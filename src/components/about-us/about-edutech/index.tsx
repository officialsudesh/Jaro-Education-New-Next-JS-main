import React from 'react';
import { Container } from 'react-bootstrap';
import CountUp from 'react-countup';
import styles from './edutech.module.scss';
import useAnimateSections from '@/hooks/ScrollAnimate';
import { AboutEdutechBannerProps } from '@/type/aboutusinterface';

const AboutEdutechIndustry: React.FC<AboutEdutechBannerProps> = ({ details }) => {

    const animations = [
        {
            selector: ".aboutcounter-gsap-element",
            yOffset: 100,
            duration: 1.5,
            delay: 0.5,
        },
    ];

    useAnimateSections(animations);
    return (
        <section className='secPad'>
            <Container>
                <div className='aboutcounter-gsap-element'>
                    <div className={`${styles.edutechCards}`}>
                        <div className='d-md-flex justify-content-between text-center'>
                            {
                                details.map((edutechCounterItem, index) =>
                                    <div key={index} className={`${styles.edutechContent} position-relative`}>
                                        {
                                            edutechCounterItem.type === 'text' && edutechCounterItem.title &&
                                            <h6>{edutechCounterItem.title}</h6>
                                        }
                                        {
                                            edutechCounterItem.type === 'counter' && edutechCounterItem.title &&
                                            <h6>
                                                <CountUp
                                                    start={0}
                                                    end={Number(edutechCounterItem.title.replace(/,/g, ''))}  // Remove commas for numeric conversion
                                                    duration={3}
                                                    enableScrollSpy={true}
                                                    scrollSpyOnce={true}
                                                    scrollSpyDelay={1000}
                                                    suffix={edutechCounterItem.suffix}
                                                />
                                            </h6>
                                        }
                                        <p>{edutechCounterItem.subtitle}</p>
                                    </div>
                                )
                            }
                        </div>
                    </div>

                </div>

            </Container>
        </section>
    )
}

export default AboutEdutechIndustry;