import React, { useState } from "react";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./talkus.module.scss";
// import assisImg from "../../../../public/svgs/assisImg.svg";
// import Link from "next/link";
import useAnimateSections from "@/hooks/ScrollAnimate";
import StudentHelpFormCanvas from "../student-help-form-canvas";
interface listArr {
  heading: string;
  content: string;
  talk_images : string;
}
interface talkusProps {
  content: string;
  heading: string;
  short_description: string;
  ctaLink: string;
  ctaText: string;
  timing: string;
  listArr: listArr[];
}
const ContentnTalkUs = ({
  content,
  heading,
  short_description,
  timing,
  listArr,
  // ctaLink,
  ctaText,
}: talkusProps) => {
  const animations = [
    {
      selector: ".stud-form-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);

  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  // const handleClose = () => setShow(false);

  return (
    <>
      <section className="secPad">
        <div className="leftgradient"></div>

        <Container className="tertiary-container">
          <div
            className={`stud-form-element ${styles.content_stud}`}
            dangerouslySetInnerHTML={{
              __html: `${content}`,
            }}
          ></div>
        </Container>
      </section>

      {(heading || short_description || timing || listArr?.length > 0) && (
        <section className={`${styles.talktous} secPad`}>
          <Container className="tertiary-container">
            <h6
              className={`ft_60 fw-bold mb-md-3 mb-2 text-center poppins-700 stud-form-element`}
              dangerouslySetInnerHTML={{ __html: heading }}
            ></h6>
            <p
              className={`fs-16 mb-1 text-center poppins-400 stud-form-element ${styles.clrgray}`}
            >
              {short_description}
            </p>
            <p
              className={`fs-16 fw-bold  text-center poppins-700 mb-md-4 mb-2  stud-form-element ${styles.clrgray}`}
            >
              {timing}
            </p>
            <Row as="ul" className="list-unstyled stud-form-element">
              {listArr?.map((itm, ix) => (
                <Col as="li" md={3} key={ix}>
                  <div className="d-flex align-items-center justify-content-md-center justify-content-start gap-2">
                    <figure>
                      <Image className={styles.talkUsIcon} src={itm.talk_images} alt="img" height={48} width={48} />
                    </figure>
                    <div>
                      <label className={`${styles.clrgray} fs-14 mb-1`}>
                        {itm.heading}
                      </label>
                      <p className={`fs-12 poppins-700 ${styles.mailclr}`}>
                        {itm.content}
                      </p>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
            <div className="leftgradient"></div>
            <div className="row justify-content-center mt-4 pt-3 pt-md-4 stud-form-element">
              <div
                onClick={handleShow}
                className="btnView col-md-4 col-lg-3 col-7 justify-content-center btn"
              >
                {ctaText}
              </div>
            </div>
          </Container>
          <StudentHelpFormCanvas
            handleShow={handleShow}
            show={show}
            handleClose={() => setShow(false)}
          />
        </section>
      )}
    </>
  );
};

export default ContentnTalkUs;
