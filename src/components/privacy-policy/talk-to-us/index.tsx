import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';
import { PrivacyTalkUsProps } from '@/type/privacyinterface';
import styles from '../privacyPolicy.module.scss';
import useAnimateSections from '@/hooks/ScrollAnimate';

const PrivacyTalkToUs : React.FC<PrivacyTalkUsProps> = ({form_heading, form_description, list}) => {

    const animations = [
        {
            selector: ".privacyTalk-gsap-element",
            yOffset: 100,
            duration: 1.2,
            delay: 1,
        },
    ];

    useAnimateSections(animations);
    
  return (

    <section className={`${styles.privacyTalk} secPad`}>
        <Container>
            <div className='privacyTalk-gsap-element'>
                <div className='text-md-center mb-md-4 pb-md-3 mb-3 pb-2'>
                    <h4 dangerouslySetInnerHTML={{ __html: `${form_heading}` }}></h4>
                    <h6>{form_description}</h6>
                    <label>From 10 AM to 7 PM</label>
                </div>
            
                <Row as="ul" className='justify-content-center'>
                    {
                        list.map((listTalk, index) => (
                            <Col as="li" md={3} key={index}>
                                <div className={`${styles.contactPrivacy} d-flex position-relative mb-md-0 pb-md-0 pb-4 mb-4`}>
                                    <div className="flex-shrink-0">
                                        <Image src={listTalk.talk_images} width={48} height={48} alt="talk-to-us-icons" />
                                    </div>
                                    <div className="flex-grow-1 ms-3">
                                        <h5>{listTalk.heading}</h5>
                                        <p>
                                            {listTalk.heading === 'Email Id' ? (
                                            <Link href={`mailto:${listTalk.content}`}>{listTalk.content}</Link>
                                            ) : listTalk.heading === 'Number' ? (
                                            <Link href={`tel:${listTalk.content}`}>{listTalk.content}</Link>
                                            ) : (
                                            listTalk.content
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </Col>
                        ))
                    }
                </Row>
            </div>
        </Container>
    </section>
  )
}

export default PrivacyTalkToUs;