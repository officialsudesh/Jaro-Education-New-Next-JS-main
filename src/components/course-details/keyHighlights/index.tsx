import React from "react";
import Image from "next/image";
import {Col, Container, Row} from "react-bootstrap";
// import ListItems from '../common/listItems';
import styles from "./keyhighlights.module.scss";
import {KeyHighlightsProps} from "@/type/courseDetails";

const KeyHighlights: React.FC<KeyHighlightsProps> = ({
  heading,
  short_description,
  description,
  image,
}) => {
  return (
    <Container>
      <Col md={{span: 10}} className="mx-auto">
        <div className="text-center px-3 px-md-0">
          <h3
            className="text-center cmn_title raleway-ff mb-3 mb-md-4"
            dangerouslySetInnerHTML={{__html: heading}}></h3>
          <p className={`fs-24 ${styles["jar-section-des"]}`}>
            {short_description}
          </p>
        </div>
        <Row className="gx-md-5 mt-5">
          <Col md={{span: 6}}>
            <div className="pe-md-5 me-md-5">
              {/* <ListItems highlights={highlights} /> */}
              <div
                className="jar-blocklist"
                dangerouslySetInnerHTML={{__html: description}}></div>
            </div>
          </Col>
          <Col className="pt-4 pt-md-0 text-center">
            <Image
              className={`jar-radius-32 ${styles["jar-listfig"]} mt-2 mt-md-0 object-contain`}
              width={552}
              height={446}
              src={image}
              alt="Key Highlights Jaro Education"
            />
          </Col>
        </Row>
      </Col>
    </Container>
  );
};

export default KeyHighlights;
