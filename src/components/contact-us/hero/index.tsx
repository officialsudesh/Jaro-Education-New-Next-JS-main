import Link from "next/link";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./contecthero.module.scss";
import useAnimateSections from "@/hooks/ScrollAnimate";

interface banner {
  heading: string;
  subheading: string;
  explore_cta_link_text: string;
  faqtext: string;
  faqurl: string;
  explore_cta_url: string;
}

const Hero = ({
  heading,
  subheading,
  explore_cta_link_text,
  faqtext,
  faqurl,
  explore_cta_url,
}: banner) => {
  //gsap text animation
  const animations = [
    {
      selector: ".hero-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className="secPad hero-element pt-md-5 pt-4">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <div
          className={`${styles.content} text-center d-flex flex-column gap-4`}
        >
          <h1
            className="ft_64 fw-semibold"
            dangerouslySetInnerHTML={{ __html: `${heading}` }}
          ></h1>
          <p className="fs-20">{subheading}</p>
          <Row className="justify-content-center">
            <Col md={2} className="col-6">
              {" "}
              <Link href={`${explore_cta_url}`} className="btnView pointer">
                {explore_cta_link_text}
              </Link>
            </Col>
            <Col md={2} className="col-6">
              <Link href={`${faqurl}`} className="btnwhite pointer btn">
                {faqtext}
              </Link>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
