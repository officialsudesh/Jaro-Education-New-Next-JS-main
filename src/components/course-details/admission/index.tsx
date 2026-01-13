import { HighlightsSectionProps } from "@/type/courseDetails";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
// import ListItems from "../common/listItems";
import ApplicationProcess from "../common/applicationprocess";
import styles from "./admission.module.scss";

const Admission: React.FC<HighlightsSectionProps> = ({
  heading,
  short_description,
  pheading,
  description,
  circles,
  image,
}) => {
  return (
    <Container>
      <Col md={10} className="mx-auto">
        <h2
          dangerouslySetInnerHTML={{ __html: heading }}
          className={`raleway-ff cmn_title text-center mb-4 jar-clr-pri ${styles["jar-sectionheading"]}`}
        ></h2>
        <h4 className={`fs-24 text-center ${styles["jar-sectiontitle"]}`}>
          {short_description}
        </h4>
        <Row className="gx-4 gx-md-5 my-md-5 justify-content-center">
          {/* Image */}
          {image && (
            <Col md={description ? 6 : 12} className="my-4 my-md-0 text-center">
              <Image
                width="552"
                height="168"
                src={image}
                alt={heading}
                className="img-fluid installmentBdr"
              />
            </Col>
          )}
          {description && (
            <Col md={image ? 6 : 12}>
              {/* <ListItems highlights={highlightsSection.highlights} /> */}
              <div
                className="jar-blocklist"
                dangerouslySetInnerHTML={{ __html: description }}
              ></div>
            </Col>
          )}
        </Row>
        {circles && (
          <ApplicationProcess numbersSection={circles} pheading={pheading} />
        )}
      </Col>
    </Container>
  );
};

export default Admission;
