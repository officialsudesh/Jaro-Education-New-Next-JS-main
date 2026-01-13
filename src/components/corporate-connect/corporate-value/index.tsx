import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import CountUp from "react-countup";
import styles from "./value.module.scss";
import { CorporateValueProps } from "@/type/corporateinterface";
import ValueSwiper from "./valueswiper";
import useAnimateSections from "@/hooks/ScrollAnimate";

const CorporateValue: React.FC<CorporateValueProps> = ({
  heading,
  subheading,
  emps_vals_add,
  jaro_clients_logs,
}) => {
  //gsap text loading animation script
  const animations = [
    {
      selector: ".value-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);
  //gsap text loading animation script

  return (
    <section className={`${styles.corporate_value} value-element secPad `}>
      <Container>
        <Row>
          <Col lg={6}>
            <h4 dangerouslySetInnerHTML={{ __html: `${heading}` }}></h4>
          </Col>
          <Col lg={6}>
            <Row>
              {emps_vals_add.map((ValueData, index) => (
                <>
                  <Col
                    key={index}
                    xs={6}
                    lg={3}
                    className="mb-3 pb-1 mb-md-0 pb-md-0"
                  >
                    <h5>
                      <CountUp
                        end={ValueData.emp_pers}
                        scrollSpyOnce={true}
                        enableScrollSpy={true}
                        separator=""
                      />
                      {ValueData.num_suffix}
                    </h5>
                    <p>{ValueData.emp_titles}</p>
                  </Col>
                </>
              ))}
            </Row>
          </Col>
          {jaro_clients_logs && (
            <Col lg={12}>
              <ValueSwiper
                subheading={subheading}
                jaro_clients_logs={jaro_clients_logs}
              />
            </Col>
          )}
        </Row>
      </Container>
    </section>
  );
};

export default CorporateValue;
