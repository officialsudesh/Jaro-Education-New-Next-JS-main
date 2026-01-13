import React from "react";
import { Container } from "react-bootstrap";
import AwardsSwiper from "./awardsSwiper";
import styles from "../awards-recognitions/awards.module.scss";
import Image from "next/image";
import RightArrow from "../../../../public/svgs/awards-right-arrow.svg";
import LeftArrow from "../../../../public/svgs/awards-left-arrow.svg";
import { AwardsRecognitionsProps } from "@/type/interface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const AwardsRecognitions: React.FC<AwardsRecognitionsProps> = ({
  awards_heading,
  short_description,
  award_posts,
}) => {
  const animations = [
    {
      selector: ".jsawards-element",
      yOffset: 100,
      duration: 1.2,
      delay: 0.1,
    },
  ];

  useAnimateSections(animations);
  return (
    <section
      className={`${styles.awards_recognitions} secPad jsawards-element`}
    >
      <Container className="tertiary-container">
        <div className="d-flex justify-content-between align-items-end">
          <div className={`${styles.awards_impact}`}>
            <h6
              dangerouslySetInnerHTML={{
                __html: `${awards_heading}`,
              }}
            ></h6>
            <p>{short_description}</p>
          </div>
          {/* for desktop arrow */}
          <div className={`${styles.awards_arrows} `}>
            <div className="custom-arrow custom-prev">
              <Image src={LeftArrow} alt="Arrow" height={80} width={80} />
            </div>{" "}
            <div className="custom-arrow custom-next">
              <Image src={RightArrow} alt="Arrow" height={80} width={80} />
            </div>
          </div>
        </div>
      </Container>
      <div className="">
        <AwardsSwiper awardsData={award_posts} />
      </div>
    </section>
  );
};

export default AwardsRecognitions;
