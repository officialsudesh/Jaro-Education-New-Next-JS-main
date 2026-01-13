import React from "react";
import {Col, Container, Row} from "react-bootstrap";
// import CountUp from 'react-countup';
import styles from "./numberCounter.module.scss";
import {CorporateCounterProps} from "@/type/corporateinterface";
import CountUp from "react-countup";
import useAnimateSections from "@/hooks/ScrollAnimate";

const CorporateCounter = ({counters}: CorporateCounterProps) => {
  //gsap text loading animation script
  const animations = [
    {
      selector: ".counter-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section
      className={`${styles.corporate_counter} position-relative counter-element`}>
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <Row>
          {counters.map((counterData, index) => (
            <>
              <Col
                key={index}
                xs={6}
                md={6}
                lg={3}
                className="mb-md-0 pb-md-0 mb-4 pb-3">
                <h4>
                  {/* <CountUp
                                        start={0} end={counterData.nums_counts} duration={5} scrollSpyOnce={true} enableScrollSpy={true} useIndianSeparators={true}
                                    /> */}
                  <CountUp
                    start={0}
                    end={counterData.nums_counts}
                    enableScrollSpy={true}
                    scrollSpyOnce={true}
                    scrollSpyDelay={500}
                    separator=""
                  />
                  {counterData.number_sufix}
                  {/* {counterData.countsufix} */}
                </h4>
                <p>{counterData.counts_title}</p>
              </Col>
            </>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default CorporateCounter;
