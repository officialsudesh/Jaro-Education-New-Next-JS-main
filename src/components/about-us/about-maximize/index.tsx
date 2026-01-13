import React from 'react';
import { Container } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';
import { AboutMaximizeProps } from '@/type/aboutusinterface';
import useAnimateSections from '@/hooks/ScrollAnimate';
import styles from './maximize.module.scss';
// import BannerImage from '../../../../public/images/maximize-banner.png';

const AboutMaximize: React.FC<AboutMaximizeProps> = ({ image, heading, ctalinktext, ctaurl }) => {

    const animations = [
        {
            selector: ".maximize-gsap-element",
            yOffset: 100,
            duration: 1.5,
            delay: 0.5,
        },
    ];

    useAnimateSections(animations);

    return (
        <section className='secPad'>
            <Container className='primary-container'>
                <div className='position-relative maximize-gsap-element'>
                    <Image className={`${styles.maximizeBanner}`} width={1440} height={450} src={image} alt={'banner image'} />
                    <div className={`${styles.maximizeCard}`}>
                        <h6>{heading}</h6>
                        <Link href={ctaurl} className='btnView' >
                            {ctalinktext}
                        </Link>
                    </div>
                </div>

            </Container>
        </section>
    )
}

export default AboutMaximize;