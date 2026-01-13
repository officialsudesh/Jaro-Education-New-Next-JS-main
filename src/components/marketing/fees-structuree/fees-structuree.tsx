import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import styles from './fees-structuree.module.scss'
import { FeesstructureeProps } from '@/type/in-demand-course'
import Image from "next/image";
import useAnimateSections from '@/hooks/ScrollAnimate';

const Feesstructuree:React.FC <FeesstructureeProps> = ({heading,title,subtitle,paytitle,paysubtitle,belowtitle,payimage,feetitle,feeamount,fees_structure}) => {

    const animations = [
        {
          selector: ".feees-element",
          yOffset: 100,
          duration: 1.3,
          delay: 0.5,
        },
      ];
    
    useAnimateSections(animations);

  return (
   <Container>
    <div className={`${styles.fess_structuree} feees-element`}> 
        <h2 className='mb-4 pb-2 text-center'>{heading}</h2>
        <div className={`${styles.fess_structuree_box}`}>
            <div className={`${styles.emi}`}>
                <h5 className='fs-24 mb-2 '>{title}</h5>
                <p>{subtitle}</p>
            </div>
            <Row className="mt-4 pt-3 px-md-4 mx-md-2">
                <Col className='p-0 px-md-0 px-4 mx-md-0 mx-2' md={8}>
                    <div className={`${styles.fess_structuree_grids}`}>
                        <h6 className='fs-24'>{paytitle}</h6>
                        <p className='fs-16 mt-3'>{paysubtitle}</p>
                        <div className={`${styles.gap96} d-flex flex-wrap align-items-center my-4 py-3`}>
                            {fees_structure.map((section, index) => (
                                <>
                                    <div key={index} className="d-flex align-items-center gap-92">
                                        <Image className='me-2 pe-1' src={section.cards_icons} width={24} height={24} alt="Arrow" />
                                        <span>{section.banking_cards}</span>
                                    </div>
                                </>
                            ))}
                        </div>
                        <p>{belowtitle}</p>
                    </div>
                </Col>
                <Col className='p-0 px-md-0 px-2' md={4}>
                    <Image className='w-100 pt-md-0 pt-4 pb-md-0 pb-4 mb-md-0 mb-3' src={payimage} width={100} height={100} alt="Arrow" />
                </Col>
            </Row>
            <div className={`${styles.blueee}`}>
                <h6>{feetitle}</h6>
                <span>{feeamount}</span>
            </div>                                                  
        </div>  
    </div>
   </Container>
  )
}

export default Feesstructuree
