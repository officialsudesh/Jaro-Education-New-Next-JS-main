import React from 'react';
import { Container } from 'react-bootstrap';
import { PrivacyPolicyContentProps } from '@/type/privacyinterface';
import useAnimateSections from '@/hooks/ScrollAnimate';
import styles from '../privacyPolicy.module.scss'


const PrivacyPolicyContents: React.FC<PrivacyPolicyContentProps> = ({ content }) => {

    const animations = [
        {
            selector: ".privacyContent-gsap-element",
            yOffset: 100,
            duration: 2,
            delay: 1,
        },
    ];

    useAnimateSections(animations);

    return (
        <section className={`${styles.privacyContents}`}>
            <Container>
                <div className='privacyContent-gsap-element'>
                    <div dangerouslySetInnerHTML={{ __html: `${content}` }}></div>
                </div>
            </Container>
        </section>
    )
}

export default PrivacyPolicyContents