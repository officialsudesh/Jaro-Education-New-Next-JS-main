import React from "react";
import Image from "next/image";
import { Container, Row, Col } from "react-bootstrap";
import { BootcampKeyhighlightsProps } from "@/type/bootcamp";
import useAnimateSections from "@/hooks/ScrollAnimate";
import styles from "./bootcampkeyhiglights.module.scss";

const BootcampKeyhighlights: React.FC<BootcampKeyhighlightsProps> = ({
  heading,
  description,
  image,
}) => {
  const animations = [
    {
      selector: ".keyhighlight-gsap-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.3,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.bootcampKeyhighlights} secPad`}>
      <Container className="tertiary-container">
        <div className="keyhighlight-gsap-element">
          <Row>
            <Col md={7}>
              <h5>{heading}</h5>
              <div dangerouslySetInnerHTML={{ __html: `${description}` }}></div>
            </Col>
            <Col md={4} className="offset-md-1">
              <Image
                className={`${styles.KeyHighlightIcon} img-fluid`}
                width={232}
                height={510}
                src={image}
                alt={heading}
              />
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default BootcampKeyhighlights;
