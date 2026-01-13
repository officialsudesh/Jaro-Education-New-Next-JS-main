import React from "react";
import { Container } from "react-bootstrap";
import styles from "./partners.module.scss";
import PartnersSwiper from "./partnersSwiper";
// import { AcademeicSectionProps } from "@/type/interface";
import SectionTitle from "../common-heading";
import useAnimateSections from "@/hooks/ScrollAnimate";
interface partnersProps {
  heading: string;
  Logos: Logos[];
}
interface Logos {
  url: string;
  sizes: {
    height: number;
    width: number;
  };
}
const PartnersLogos: React.FC<partnersProps> = ({ heading, Logos }) => {
  const animations = [
    {
      selector: ".jspartners-element",
      yOffset: 100,
      duration: 1.2,
      delay: 0.2,
    },
  ];

  useAnimateSections(animations);
  return (
    <section className="secPad">
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <Container className="p-md-16 p-0">
        <div className={`${styles.parnters} jspartners-element`}>
          <SectionTitle titletext={`${heading}`} />
          <PartnersSwiper Logos={Logos} />
        </div>
      </Container>
    </section>
  );
};

export default PartnersLogos;
