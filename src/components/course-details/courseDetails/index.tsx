import { CourseListProps } from "@/type/courseDetails";
import React from "react";
import styles from "./courseDetails.module.scss";
import { Col, Container } from "react-bootstrap";

const CourseDetailsList: React.FC<CourseListProps> = ({ details }) => {
  return (
    <>
      {details && (
        <section className="jar-spacing-60">
          <Container>
            <Col
              className="mx-auto d-flex justify-content-center"
              md={12}
              lg={11}
            >
              <div
                className={`jar-rec jar-radius-32 ${styles["jar-rec-innerspace"]} d-inline-block`}
              >
                <ul className={`${styles["jar-course-details-list"]} `}>
                  {details.map((item, index) => (
                    <li
                      className={`${styles["jar-course-details-list__item"]}`}
                      key={index}
                    >
                      <span className="fs-14 blue_clr">{item.heading}</span>
                      <p className="fs-20"> {item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Col>
          </Container>
        </section>
      )}
    </>
  );
};

export default CourseDetailsList;
