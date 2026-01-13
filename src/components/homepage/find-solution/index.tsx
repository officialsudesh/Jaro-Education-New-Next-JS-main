import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
import styles from "../find-solution/findsolution.module.scss";
import LeftAnchor from "../../../../public/svgs/left-anchor.svg";
import RightAnchor from "../../../../public/svgs/right-anchor.svg";
import Link from "next/link";
import { findSolutionprops } from "@/type/interface";
// import useAnimateSections from "@/hooks/ScrollAnimate";

const FindSolution: React.FC<{ findData?: findSolutionprops }> = ({
  findData,
}) => {
  // console.log(findData?.first_card, "findData");
  // const animations = [
  //   {
  //     selector: ".jsfind-element",
  //     yOffset: 100,
  //     duration: 1.2,
  //     delay: 1,
  //   },
  //   {
  //     selector: ".find-element",
  //     yOffset: 120,
  //     duration: 1.5,
  //     delay: 1,
  //   },
  // ];

  // useAnimateSections(animations);
  return (
    <section className={`${styles.find_solution} secPad`}>
      <Container className="primary-container">
        <h3
          className="raleway-ff fw-semibold text-center ft_64 jsfind-element"
          dangerouslySetInnerHTML={{ __html: `${findData?.heading}` }}
        ></h3>
        <p className="fs-24 jsfind-element">{findData?.description}</p>
        <Row>
          {findData?.first_card && (
            <Col lg={6}>
              <div
                className={`${styles.course_card} position-relative find-element`}
              >
                {findData?.first_card.find_image.url && (
                  <Image
                    className={`${styles.effort_image} w-100`}
                    width="600"
                    height="632"
                    src={`${findData?.first_card.find_image.url}`}
                    alt="Confused which course is best for you?"
                    loading="lazy"
                  />
                )}
                <div className={`${styles.course_content}`}>
                  <h3
                    dangerouslySetInnerHTML={{
                      __html: `${findData?.first_card.find_what_section_rep_text}`,
                    }}
                  ></h3>
                  <Link
                    href={findData?.first_card.find_what_section_cta}
                    className={styles.slider_btn}
                  >
                    <Image
                      className={`${styles.left_anchor}`}
                      src={LeftAnchor}
                      alt="LeftAnchor"
                    />
                    <span> {findData?.first_card.find_what_cta_label}</span>
                    <Image
                      className={`${styles.right_anchor}`}
                      src={RightAnchor}
                      alt="RightAnchor"
                    />
                  </Link>
                </div>
              </div>
            </Col>
          )}

          <Col lg={6}>
            {findData?.other_cards.map((ele, idx) => (
              <>
                <div
                  key={idx}
                  className={`${styles.explore_course} position-relative find-element`}
                >
                  <Image
                    className={`${styles.explore_icon} w-100`}
                    width="600"
                    height="300"
                    src={`${ele.find_image.url}`}
                    alt="Confused which course is best for you?"
                  />
                  <div className={`${styles.explore_content}`}>
                    <div className="d-md-flex justify-content-around align-items-center ms-3 ms-md-0">
                      <h6
                        dangerouslySetInnerHTML={{
                          __html: `${ele.find_what_section_rep_text}`,
                        }}
                      ></h6>
                      <Link
                        href={ele.find_what_section_cta}
                        className={styles.slider_btn}
                      >
                        <Image
                          className={`${styles.left_anchor}`}
                          src={LeftAnchor}
                          alt="LeftAnchor"
                        />
                        <span> {ele.find_what_cta_label}</span>
                        <Image
                          className={`${styles.right_anchor}`}
                          src={RightAnchor}
                          alt="RightAnchor"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default FindSolution;
