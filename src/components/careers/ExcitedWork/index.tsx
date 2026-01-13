import React, { useState } from "react";
import Image from "next/image";
// import Link from 'next/link';
import { Container } from "react-bootstrap";
import useAnimateSections from "@/hooks/ScrollAnimate";
import styles from "../../about-us/about-maximize/maximize.module.scss";
import exited from "./exitedwork.module.scss";
import { AboutMaximizeProps } from "@/type/career";
import CareersForm from "../careers-form-popup";
// import UploadModal from "../UploadModal";

const ExcitedWork: React.FC<AboutMaximizeProps> = ({
  image,
  heading,
  subheading,
  cta_link_text,
}) => {
  const animations = [
    {
      selector: ".maximize-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];
  useAnimateSections(animations);
  const [showModal, setShowModal] = useState(false);
  const handleShow = () => {
    setShowModal(true);
  };
  const handleHide = () => {
    setShowModal(false);
  };

  return (
    <>
      <section className="secPad">
        <Container className="primary-container">
          <div className="position-relative maximize-gsap-element">
            <Image
              className={`${styles.maximizeBanner} ${exited["jar-banner-fig"]}`}
              width={1440}
              height={450}
              src={image}
              alt={"Jaro Education"}
            />
            <div
              className={`${styles.maximizeCard} ${exited["jar-overide-cntwidth"]}`}
            >
              <h6 className={`${exited["jar-banner-heading"]}`}>{heading}</h6>
              <p className={`fs-20 text-white ${exited["jar-banner-des"]}`}>
                {subheading}
              </p>
              <div
                onClick={handleShow}
                className="btnView mt-3 mt-md-4 d-inline-flex pointer"
              >
                {cta_link_text}
              </div>
            </div>
          </div>
        </Container>
      </section>
      <CareersForm showModal={showModal} handleHide={handleHide} />
    </>
  );
};

export default ExcitedWork;
