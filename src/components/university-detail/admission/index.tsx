import React from "react";
import { Container, Row, Col } from "react-bootstrap";
// import ListItems from "../common/listItems";
import ApplicationProcess from "../../../components/course-details/common/applicationprocess";
import styles from "./admission.module.scss";
import { AdmissionSectionProps } from "@/type/universitydetails";

const AdmissionEditorData: React.FC<AdmissionSectionProps> = ({
  heading,
  short_description,
  pheading,
  description = "",
  circles,
  editordata,
}) => {
  const slugify = (text: string) =>
    text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-");

  return (
    <Container>
      <Col md={10} className="mx-auto mb-4">
        {heading && (
          <h2
            dangerouslySetInnerHTML={{ __html: heading }}
            className={`raleway-ff cmn_title text-center jar-clr-pri ${styles["jar-sectionheading"]}`}
          ></h2>
        )}
        {short_description && (
          <h4
            className={`fs-24 text-center ${styles["jar-sectiontitle"]} mb-3 mb-md-0`}
          >
            {short_description}
          </h4>
        )}
        <Row className="gx-4 gx-md-5 my-4">
          {description && (
            <Col md={12}>
              <div
                className="jar-blocklist jar-blocklist--stars jar-stars-sec"
                dangerouslySetInnerHTML={{ __html: description }}
              ></div>
            </Col>
          )}
        </Row>

        {editordata && (
          <div id={slugify(editordata.scrolltitle || "")}>
            {editordata.heading && (
              <h4
                className={`fs-24 text-center py-md-4  ${styles["jar-sectiontitle"]} mb-2 mb-md-4 poppins-500`}
              >
                {editordata.heading}
              </h4>
            )}
            {editordata.description && (
              <div
                className={`${styles["jar-bodycontent"]} text-center`}
                dangerouslySetInnerHTML={{
                  __html: editordata.description || "",
                }}
              ></div>
            )}
          </div>
        )}

        {circles && circles.length > 0 && (
          <ApplicationProcess numbersSection={circles} pheading={pheading} />
        )}
      </Col>
    </Container>
  );
};

export default AdmissionEditorData;
