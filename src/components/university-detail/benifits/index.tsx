import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import CountUp from 'react-countup';
// import styles from '../../../components/corporate-connect/corporate-value';
import styles from "./benifis.module.scss"
import useAnimateSections from '@/hooks/ScrollAnimate';
import { BenifitsProps } from '@/type/universitydetails';
import valuestyles from "../../corporate-connect/corporate-value/value.module.scss"

const BenifitsExplore: React.FC<BenifitsProps> = ({ heading, emps_vals_add }) => {
    const animations = [
      {
        selector: ".value-element",
        yOffset: 100,
        duration: 1.5,
        delay: 0.5,
      },
    ];
  
    useAnimateSections(animations);
  
    const empsvaladdsArray = Array.isArray(emps_vals_add) ? emps_vals_add : [];
  
    return (
      <section className={`${valuestyles.corporate_value} value-element `} >
        <Container>
          <div className={`${styles['jar-numbers-container']}`}>
            
            <div>
              <h4 className={`${styles['jar-numbers-heading']} poppins-600`} dangerouslySetInnerHTML={{ __html: `${heading}` }}></h4>
            </div>
            
            <div>
              <Row>
                {empsvaladdsArray.map((ValueData, index) => (
                  <Col key={index} xs={6} lg={3} className="mb-3 pb-1 mb-md-0 pb-md-0">
                    <h5>
                      <CountUp end={ValueData.emp_pers} scrollSpyOnce={true} enableScrollSpy={true} separator="" />
                      {ValueData.num_suffix}
                    </h5>
                    <p>{ValueData.emp_titles}</p>
                  </Col>
                ))}
              </Row>
            </div>
          </div>
        </Container>
      </section>
    );
  };
  
  export default BenifitsExplore;
  