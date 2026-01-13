import React from "react";
import Link from "next/link";
import { Container } from "react-bootstrap";
import styles from "./couselling.module.scss";
import { CarrerCounsellingProps } from "@/type/aboutusinterface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const CarrerCouselling: React.FC<CarrerCounsellingProps> = ({ heading, subheading, experience_data }) => {

  const animations = [
    {
      selector: ".career-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.aboutCareerCounselling} secPad`}>
      <Container className="primary-container">
        <div className="career-gsap-element">
          <h4 className="text-center">{heading}</h4>
          <p className={`${styles.careerSolution}`}>
            {subheading}
          </p>
          <div className={`${styles.careersGrids}`}>
            {
              experience_data.map((careerData, index) =>
                <div key={index} className={`${styles.careersCards}`}>
                  <h6>{careerData.title}</h6>
                  <p>{careerData.subtitle}</p>
                  <div className={`${styles.btncontainer}`}>
                    {
                      careerData.ctalinktext && careerData.ctalinktext &&
                      <Link href={careerData.ctaurl} className="btnView">
                        {careerData.ctalinktext}
                      </Link>
                    }
                    {
                      careerData.cta_link_text && careerData.cta_link_text &&
                      <Link href={careerData.cta_url} className="btnView">
                        {careerData.cta_link_text}
                      </Link>
                    }
                  </div>
                </div>
              )
            }
          </div>
        </div>
      </Container>
    </section >
  );
};

export default CarrerCouselling;
