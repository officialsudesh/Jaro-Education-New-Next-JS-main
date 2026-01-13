import React from 'react';
import { Container } from 'react-bootstrap';
import Image from 'next/image';
import { PrivacyBannerProps } from '@/type/privacyinterface';
import useAnimateSections from '@/hooks/ScrollAnimate';
import styles from '../privacyPolicy.module.scss'

const PrivacyBanner: React.FC<PrivacyBannerProps> = ({ heading, image }) => {

    const animations = [
        {
            selector: ".privacyBanner-gsap-element",
            yOffset: 100,
            duration: 1.5,
            delay: 0.5,
        },
    ];

    useAnimateSections(animations);

    return (
        <section className={`${styles.privacyBanner} secPad position-relative`}>
            <Container>
                <div className='position-relative privacyBanner-gsap-element'>
                    <figure>
                        <Image className={`${styles.policBannerICon} img-fluid`} width={1440} height={410} src={image} alt={'policy-banner-image'} />
                    </figure>
                    <h4 className='ft_64 fw-semibold raleway-ff' dangerouslySetInnerHTML={{ __html: `${heading}` }}></h4>
                </div>
            </Container>
            <div className='leftgradient'></div>
        </section>
    )
}

export default PrivacyBanner;