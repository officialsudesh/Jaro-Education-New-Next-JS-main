import { CertificateProps } from "@/type/courseDetails";
import Link from "next/link";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import styles from "./careercertificate.module.scss";

const CareerCertificate: React.FC<CertificateProps> = ({
  heading,
  description,
  certificate,
  cta_url,
  cta_text,
}) => {
  //redirect to top form script
  const scrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  //redirect to top form script

  const leftColSize = certificate ? 6 : 12;

  return (
    <div className="jar-spacing-80 pt-md-0">
      <Container>
        <Col className="mx-auto" md={{ span: 10 }}>
          <Row className="align-items-center gx-4">
            <Col
              className={styles["jar-certificate-cnt"]}
              md={{ span: leftColSize }}
            >
              <h3
                className="cmn_title raleway-ff mb-0"
                dangerouslySetInnerHTML={{ __html: heading }}
              ></h3>
              <div
                className="fs-14 pe-md-5 me-md-5 my-md-2 jar-blocklist"
                dangerouslySetInnerHTML={{ __html: description }}
              ></div>
              {cta_url ? (
                <Link href={cta_url} passHref legacyBehavior>
                  <a className="btnBlueOrg jar-btn-lg mt-2 md-mt-4">
                    <span className="labelUp">{cta_text}</span>
                    <span className="labelUp">{cta_text}</span>
                  </a>
                </Link>
              ) : (
                <Link
                  href={"#"}
                  className={`btnBlueOrg jar-btn-lg mt-2 md-mt-4`}
                  onClick={scrollToForm}
                >
                  <span className="labelUp">{cta_text}</span>
                  <span className="labelUp"> {cta_text}</span>
                </Link>
              )}
              {/* <Link
                href={cta_url}
                className={`btnBlueOrg jar-btn-lg mt-2 md-mt-4`}
                onClick={scrollToForm}
              >
                <span className="labelUp">{cta_text}</span>
                <span className="labelUp"> {cta_text}</span>
              </Link> */}
            </Col>
            {certificate && (
              <Col className="pt-4 pt-md-0 mt-2 mt-md-0" md={{ span: 6 }}>
                <Image
                  className={styles["jar-certificate-fig"]}
                  width={584}
                  height={406}
                  src={certificate}
                  alt={heading}
                />
              </Col>
            )}
          </Row>
        </Col>
      </Container>
    </div>
  );
};

export default CareerCertificate;
