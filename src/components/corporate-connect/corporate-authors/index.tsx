import React from "react";
import {Col, Container, Row} from "react-bootstrap";
import Image from "next/image";
import useAnimateSections from "@/hooks/ScrollAnimate";
import {CorporateGalleryProps} from "@/type/corporateinterface";
import styles from "./authors.module.scss";

const CorporateAuthors: React.FC<CorporateGalleryProps> = ({
  image_one,
  image_two,
  image_three,
  image_four,
  image_five,
  image_six,
  image_seven,
  image_eight,
  image_nine,
  image_ten,
}) => {
  const animations = [
    {
      selector: ".authors-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section
      className={`${styles.corporate_gallery} secPad  mb-md-5 pb-md-5 mb-4 pb-3`}>
      <Container>
        <div className="authors-gsap-element">
          <Row>
            <Col lg={7} xsm={12} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={700}
                height={345}
                src={image_one}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={3} xs={7} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={340}
                height={345}
                src={image_two}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={2} xs={5} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={220}
                height={345}
                src={image_three}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={4} xs={12} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={450}
                height={345}
                src={image_four}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={3} xs={7} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={450}
                height={345}
                src={image_five}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={2} xs={5} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={450}
                height={345}
                src={image_six}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={3} xs={12} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={450}
                height={345}
                src={image_seven}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={3} xs={6} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={450}
                height={345}
                src={image_eight}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={7} xs={6} className="mb-3">
              <Image
                className="img-fluid w-100"
                width={450}
                height={345}
                src={image_nine}
                alt="Jaro Education"
              />
            </Col>
            <Col lg={2} xs={12}>
              <Image
                className="img-fluid w-100"
                width={450}
                height={345}
                src={image_ten}
                alt="Jaro Education"
              />
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default CorporateAuthors;
