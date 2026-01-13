import React from "react";
import { Container } from "react-bootstrap";
import { admissionsProps } from "@/type/universitylisting";
import ApplicationProcess from "@/components/course-details/common/applicationprocess";
import useAnimateSections from "@/hooks/ScrollAnimate";
import styles from "./admission.module.scss";
const AdmissionSteps: React.FC<admissionsProps> = ({
  heading,
  short_description,
  cards,
}) => {
  const animations = [
    {
      selector: ".je-adm-el",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);
  return (
    <section>
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <div className="je-adm-el">
          <h3 className={`text-center mb-3 ft_36 ${styles.fnt_36}`}>
            {heading}
          </h3>
        </div>
        <div className="je-adm-el">
          <p className="text-center fs-24 mb-md-3 pb-md-4 opacity-75">
            {short_description}
          </p>
        </div>
        <div className="col-lg-10 mx-auto mb-lg-5 mb-4">
          <ApplicationProcess numbersSection={cards as []} pheading={""} />
        </div>
      </Container>
    </section>
  );
};

export default AdmissionSteps;
