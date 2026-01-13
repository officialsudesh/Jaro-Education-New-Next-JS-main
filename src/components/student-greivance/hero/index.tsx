import React, { useState } from "react";
import { Container } from "react-bootstrap";
import styles from "./student.module.scss";
import Image from "next/image";
// import Link from "next/link";
import useAnimateSections from "@/hooks/ScrollAnimate";
import StudentHelpFormCanvas from "../student-help-form-canvas";
interface studBanner {
  heroImg: string;
  description: string;
  heading: string;
  ctaLink: string;
  ctaText: string;
}
const StudentsGHero = ({
  heroImg,
  description,
  heading,
  // ctaLink,
  ctaText,
}: studBanner) => {
  const animations = [
    {
      selector: ".stud-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  return (
    <section className="secPad">
      <div className="rightgradient"></div>
      <Container>
        <div className={styles.studbanner}>
          <figure>
            <Image
              src={heroImg}
              width={1200}
              height={320}
              alt={"image"}
              className="w-100 img-fluid object-fit-cover"
            />
          </figure>
          <div className={styles.studContent}>
            <h4 className="stud-element">{heading}</h4>
            <p className="stud-element">{description}</p>
            <div className="col-md-4 col-8 stud-element">
              <div className="btnView pointer" onClick={handleShow}>
                {ctaText}
              </div>
            </div>
          </div>
        </div>
      </Container>
      <StudentHelpFormCanvas
        show={show}
        handleClose={() => setShow(false)}
        handleShow={() => handleShow}
      />
    </section>
  );
};

export default StudentsGHero;
