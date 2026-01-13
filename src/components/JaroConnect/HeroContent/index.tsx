import { HeroContentProps } from '@/type/jaro-connect';
import React from 'react';
import styles from "./herocontent.module.scss"
import { Container } from 'react-bootstrap';

const HeroContent: React.FC<HeroContentProps> = ({ headingabout, description }) => {
  return (
    <section className={`${styles['jar-hero-content']} py-4`}>
        <Container>
            <div className={styles['jar-hero-content__grid']}>
                <h2 className={`${styles['jar-hero-content__heading']} raleway-ff`}>{headingabout}</h2>
                <p className={`${styles['jar-hero-content__des']} fs-24 mt-3 mt-md-0`}>{description}</p>
            </div>
        </Container>
    </section>
  )
}

export default HeroContent;
