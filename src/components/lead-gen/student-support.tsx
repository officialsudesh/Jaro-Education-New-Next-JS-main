import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, Row, Col } from "react-bootstrap";
import { StudentSupportProps } from "@/type/student-support";
import styles from "./leadgen.module.scss";
import StudentSupportFormOffcavas from "./form-student-offcanvas";

const StudentSupportForm: React.FC<StudentSupportProps> = ({
  image,
  query_assistance,
  contact_info,
}) => {
  return (
    <section className={`${styles.leadGen} position-relative secPad`}>
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <Container className="tertiary-container">
        <Row>
          <Col md={5}>
            <Image
              className={`${styles.leadFormIcon} w-100`}
              width={450}
              height={940}
              src={image}
              alt={"lead gen icon"}
            />
            <div className="mt-3 mt-md-0 mb-5 mb-md-0">
              <p
                className="my-md-4 py-3"
                dangerouslySetInnerHTML={{ __html: `${query_assistance}` }}
              ></p>
              {contact_info.map((contactItem, index) => (
                <div key={index} className={`${styles.careerContent} d-flex`}>
                  <div className="flex-shrink-0">
                    <Image
                      width={50}
                      height={50}
                      src={contactItem.icon}
                      alt={"lead gen icon"}
                    />
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <h6>{contactItem.label}</h6>
                    {contactItem.ctalink && (
                      <Link href={contactItem.ctalink} className="text-dark">
                        {contactItem.content}
                      </Link>
                    )}
                    {!contactItem.ctalink && <p>{contactItem.content}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Col>
          <Col md={7}>
            <StudentSupportFormOffcavas />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default StudentSupportForm;
