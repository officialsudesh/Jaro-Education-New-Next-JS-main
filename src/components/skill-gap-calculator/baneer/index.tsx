import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container, Row, Col} from 'react-bootstrap';
import { SkillBannerProps } from '@/type/skillgapinterface';
import useAnimateSections from '@/hooks/ScrollAnimate';
import styles from './banner.module.scss';

const SkillBanner : React.FC<SkillBannerProps> = ({heading, image, title, cta_url, cta_linktext}) => {
//gsap text loading animation script
const animations = [
  {
  selector: ".skillBanner-element",
  yOffset: 100,
  duration: 1.5,
  delay: 0.5,
  }
];

useAnimateSections(animations);

  return (
    <section className={`${styles.skillBanner} secPad skillBanner-element`}>
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <Container className='primary-container'>
        <Row className='d-flex justify-content-center align-items-center'>
          <Col md={6}>
              <h1 dangerouslySetInnerHTML={{ __html: `${heading}` }}></h1>
              <p>{title}</p>
              <ul>
                <li>Identify hidden weaknesses</li>
                <li>Gain personalized career insights</li>
                <li>Stay ahead of the competition</li>
              </ul>
              <Link href={cta_url} className='btnView d-inline-block'>{cta_linktext}</Link>
          </Col>
          <Col md={6}>
          <Image className={`${styles.skillBannerIcon} mt-4 pt-2 mt-md-0 pt-md-0`} width={680} height={640} src={image} alt={'banner-icon'}/>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default SkillBanner;