import Link from 'next/link';
import React from 'react'
import { Col, Container} from 'react-bootstrap';
import styles from "../../../components/course-details/confusedStill/confused.module.scss"
import Image from "next/image";
import { jaroEduactionProps } from '@/type/universitydetails';

const JaroEducation: React.FC<jaroEduactionProps> = ({ heading, subheading, image, cta_text, cta_url}) => {
  return (
    <div>
        <Container>
            <Col className='mx-auto align-items-center' md={{ span: 10}}>   
                <div className={`${styles['jar-cardrec']} fs-14 my-md-3 jar-radius-32`}>
                    <div className={`${styles['jar-cardrec__cnt']} fs-14 my-md-1 pe-md-5 me-md-5`}>
                        <h3 className='cmn_title raleway-ff mb-3 mb-md-4 blue_clr'>{heading}</h3>
                        <p className={`${styles['']} fs-14 my-md-3 jar-clr-77`}>{subheading}</p>
                        <Link
                            href={cta_url}
                            className={`btnBlueOrg jar-btn-lg mt-3 md-mt-4`}
                        >
                        <span className="labelUp">{cta_text}</span>
                        <span className="labelUp"> {cta_text}</span>
                        </Link>
                    </div>
                    <div className={`${styles['jar-cardrec__fig']}`}>
                         <Image width={453} height={262} src={image} alt={heading} />
                    </div>
                </div>
            </Col>
        </Container>
    </div>
  )
}

export default JaroEducation;
