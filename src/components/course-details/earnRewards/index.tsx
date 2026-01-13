import { EarnRewardsProps } from '@/type/courseDetails';
import Link from 'next/link';
import React from 'react'
import { Col, Container} from 'react-bootstrap';
import styles from "./earnReward.module.scss"
import Image from "next/image";

const EarnRewards: React.FC<EarnRewardsProps> = ({ heading, subheading, image, cta_text, cta_url}) => {
  return (
    <section className='jar-spacing-80 pt-0'>
        <Container>
            <Col className='mx-auto' md={{ span: 10}}>     
                <div className={`${styles['jar-rewards']}`}>
                    <Image className={styles['jar-rewards__fig']} width={240} height={240} src={image} alt={heading} />
                    <div className={`${styles['jar-rewards__cnt']}`}>
                        <h3 className='cmn_title raleway-ff mb-0 text-capitalize'>{heading}</h3>
                        <p className={`${styles['jar-rewards__des']} fs-24 my-md-3`}>{subheading}</p>
                        <Link
                            href={cta_url}
                            className={`btnBlueOrg jar-btn-lg mt-2 md-mt-4 mx-3 mx-md-0`}
                        >
                        <span className="labelUp">{cta_text}</span>
                        <span className="labelUp"> {cta_text}</span>

                        </Link>
                    </div>

                </div>
            </Col>
        </Container>
    </section>
  )
}

export default EarnRewards;
