import {confusedProps} from "@/type/courseDetails";
import Link from "next/link";
import React from "react";
import {Col, Container} from "react-bootstrap";
import styles from "./confused.module.scss";
import Image from "next/image";

const ConfusedStill: React.FC<confusedProps> = ({
  heading_still,
  short_still,
  image,
  cta_url_still,
  cta_text_still,
}) => {
  return (
    <Container>
      <Col className="mx-auto align-items-center" md={{span: 10}}>
        <div
          className={`${styles["jar-cardrec"]} jaroConfusedCard fs-14 my-md-3 jar-radius-32`}>
          <div className={`${styles["jar-cardrec__cnt"]} fs-14 my-md-3`}>
            <h3 className="cmn_title raleway-ff mb-3 mb-md-0 ft_64">
              {heading_still}
            </h3>
            <p className={`${styles[""]} text-white fs-14 my-md-2 jar-clr-77`}>
              {short_still}
            </p>
            <Link
              href={cta_url_still}
              className={`btnBlueOrg jar-btn-lg mt-3 md-mt-4`}>
              <span className="labelUp">{cta_text_still}</span>
              <span className="labelUp"> {cta_text_still}</span>
            </Link>
          </div>
          <div className={`${styles["jar-cardrec__fig"]}`}>
            <Image
              width={453}
              height={262}
              src={image}
              alt={heading_still || "Jaro Education"}
            />
          </div>
        </div>
      </Col>
    </Container>
  );
};

export default ConfusedStill;
