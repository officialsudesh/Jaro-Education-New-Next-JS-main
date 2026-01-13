import React from "react";
import { Col, Container } from "react-bootstrap";
import styles from "./refprocess.module.scss";
import useAnimateSections from "@/hooks/ScrollAnimate";
interface refProcess {
  heading: string;
  details: cardArr[];
}
interface cardArr {
  title: string;
  description: string;
}
const RefProcess = ({ heading, details }: refProcess) => {
  // gsap text loading animation
  const animations = [
    {
      selector: ".ref-c-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);
  return (
    <section className="secPad">
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <Container className={` tertiary-container ${styles.refSec}`}>
        <h4 className="pb-4 ref-c-element">{heading}</h4>
        <ul className="justify-content-md-between row">
          {details &&
            details.map((e, i) => (
              <Col as="li" md={3} key={i} className="mb-3 ref-c-element">
                <div className={styles.refcard}>
                  <h6 className="fs-24 fw-semibold">{e.title}</h6>
                  <p className="fs-16">{e.description}</p>
                </div>
              </Col>
            ))}
        </ul>
      </Container>
    </section>
  );
};

export default RefProcess;
