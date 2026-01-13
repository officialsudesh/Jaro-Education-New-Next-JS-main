import React from "react";
import { Col, Row } from "react-bootstrap";
import Container from "react-bootstrap/esm/Container";
import styles from "./maximise.module.scss";
import Image from "next/image";
import starRotate from "../../../../public/svgs/startrotate.svg";
import Link from "next/link";
import useIsDesktop from "@/hooks/useIsDesktop";
import useAnimateSections from "@/hooks/ScrollAnimate";
interface maximiseProps {
  heading?: string;
  subheading: string;
  calcLists: listItems[];
}
interface listItems {
  heading?: string;
  description: string;
  cta_text: string;
  cta_link: string;
}
const Maximise = ({ heading, subheading, calcLists }: maximiseProps) => {
  const isDesktop = useIsDesktop();

  //gsap text animation
  const animations = [
    {
      selector: ".max-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);
  
  return (
    <section className={`${styles.maximise_career} max-element secPad`}>
      <Container>
        <div className={`${styles.mini_container}`}>
          <h6
            className="ft_64 text-center fw-semibold"
            dangerouslySetInnerHTML={{ __html: `${heading}` }}
          ></h6>
          <p className="text-center">{subheading}</p>
          <Row className={`justify-content-between mx-1120 ${styles.row}`}>
            {calcLists.map((itm, inx) => (
              <Col lg={5} className="p-0" key={inx}>
                  <div className={`${styles.calculator_card}`}>
                    <div className={`${styles.mini_calculator_card}`}>
                      <h5 className="text-white">{itm.heading}</h5>
                      <p className="text-white">{itm.description}</p>
                      <Link
                        href={` ${itm.cta_link}`}
                        className={`d-flex align-items-center justify-content-between fs-20 fw-semibold ${styles.label}`}
                      >
                        <Image
                          src={starRotate}
                          width={isDesktop ? 24 : 16}
                          height={isDesktop ? 24 : 16}
                          alt="icon"
                          className={`${styles.iconRotate}`}
                        />{" "}
                        <span className={styles.effectshine}>
                          {" "}
                          {itm.cta_text}
                        </span>
                        <Image
                          src={starRotate}
                          width={isDesktop ? 24 : 16}
                          height={isDesktop ? 24 : 16}
                          alt="icon"
                          className={`${styles.iconRotate}`}
                        />{" "}
                      </Link>
                    </div>
                  </div>
              </Col>
            ))}

            {/* <Col lg={5} className="p-0">
              <div className={`${styles.calculator_card}`}>
                <div className={`${styles.mini_calculator_card}`}>
                  <h5 className="text-white">ROI Calculator</h5>
                  <p className="text-white">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Mattis purus id tincidunt in bibendum interdum. Dignissim
                    phasellus tincidunt ac nullam sagittis in.{" "}
                  </p>
                  <Link
                    href="#"
                    className={`d-flex align-items-center justify-content-between fs-20 fw-semibold ${styles.label}`}
                  >
                    <Image
                      src={starRotate}
                      width={isDesktop ? 24 : 16}
                      height={isDesktop ? 24 : 16}
                      alt="icon"
                      className={`${styles.iconRotate}`}
                    />{" "}
                    <span className={styles.effectshine}> Calculate now</span>
                    <Image
                      src={starRotate}
                      width={isDesktop ? 24 : 16}
                      height={isDesktop ? 24 : 16}
                      alt="icon"
                      className={`${styles.iconRotate}`}
                    />{" "}
                  </Link>
                </div>
              </div>
            </Col> */}
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Maximise;
