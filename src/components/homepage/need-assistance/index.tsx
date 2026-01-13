import React, { useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
import AssistanceForm from "./assistance-from";
import styles from "../need-assistance/needassistance.module.scss";
// import ExpandIconOne from "../../../../public/svgs/expand-icon-one.svg";
// import ExpandIconTwo from "../../../../public/svgs/expand-icon-two.svg";
// import ExpandIconThree from "../../../../public/svgs/expand-icon-three.svg";
// import ExpandIconFour from "../../../../public/svgs/expand-icon-four.svg";
// import ExpandIconFive from "../../../../public/svgs/expand-icon-five.svg";
// import ExpandIconSix from "../../../../public/svgs/expand-icon-six.svg";
// import ExpandIconSeven from "../../../../public/svgs/exapnd-icon-seven.svg";
// import ExpandIconEight from "../../../../public/svgs/expand-icon-eight.svg";
// import ExpandIconNine from "../../../../public/svgs/expand-icon-nine.svg";
import useAnimateSections from "@/hooks/ScrollAnimate";
import { NeedAssistanceFormProps } from "@/type/interface";

const NeedAssistance: React.FC<NeedAssistanceFormProps> = ({
  heading,
  description,
  timing,
  form_data,
  terms,
  city_dropdown,
  image_one,
  image_two,
  image_three,
  image_four,
  image_five,
  image_six,
  image_seven,
  image_eight,
  image_nine,
}) => {
  const animations = [
    {
      selector: ".need-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.6,
    },
  ];

  useAnimateSections(animations);
  const svgRef = useRef(null);

  return (
    <section
      className={`${styles.need_assistance} need-element secPad`}
      id="next-section"
    >
      <Container className="tertiary-container">
        <Row>
          <Col lg={5} className="d-lg-block d-none">
            <div className={`${styles.grey_card} position-relative`}>
              <Row>
                <Col lg={6} className="text-end">
                  <Image
                    className={`${styles.bounce_in_on_hover}`}
                    src={image_one}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={6} className="text-end">
                  <Image
                    className={`${styles.bounce_in_on_hover} `}
                    src={image_two}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={12} className="my-md-5  text-center">
                  <Image
                    className={`${styles.bounce_in_on_hover} ms-5 `}
                    src={image_three}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={4} className="text-center">
                  <Image
                    className={`${styles.bounce_in_on_hover} `}
                    src={image_four}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={4} className="text-center">
                  <Image
                    className={`${styles.bounce_in_on_hover} `}
                    src={image_five}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={4} className="text-end">
                  <Image
                    className={`${styles.bounce_in_on_hover} `}
                    src={image_six}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={12} className="my-md-5 text-center">
                  <Image
                    className={`${styles.bounce_in_on_hover} ms-5 `}
                    src={image_seven}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={6} className="text-center">
                  <Image
                    className={`${styles.bounce_in_on_hover} ms-5 `}
                    src={image_eight}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
                <Col lg={6} className="text-center">
                  <Image
                    className={`${styles.bounce_in_on_hover} ms-5 `}
                    src={image_nine}
                    alt="icon"
                    width={90}
                    height={90}
                  />
                </Col>
              </Row>
              <svg
                ref={svgRef}
                id="waves"
                width="100%"
                height="100%"
                viewBox="0 0 1000 1000"
              >
                <g stroke="#89A7FF" strokeWidth="1px" fill="transparent">
                  {[100, 200, 300, 400, 500, 600, 700].map((r, index) => (
                    <circle key={index} cx="100%" cy="40%" r={r}>
                      <animate
                        attributeType="CSS"
                        attributeName="r"
                        from={r}
                        to={r + 99.8}
                        dur="2s"
                        repeatCount="indefinite"
                      />
                      {r === 100 && (
                        <animate
                          attributeType="CSS"
                          attributeName="opacity"
                          from="1"
                          to=".2"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      )}
                      {r === 600 && (
                        <animate
                          attributeType="CSS"
                          attributeName="opacity"
                          from="1"
                          to=".5"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      )}
                      {r === 700 && (
                        <animate
                          attributeType="CSS"
                          attributeName="opacity"
                          from=".5"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      )}
                      {r === 800 && (
                        <animate
                          attributeType="CSS"
                          attributeName="opacity"
                          from=".5"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      )}

                      {r === 900 && (
                        <animate
                          attributeType="CSS"
                          attributeName="opacity"
                          from=".5"
                          to="0"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      )}
                    </circle>
                  ))}
                </g>
              </svg>
              <span className={`${styles.gradient_effect}`}></span>
            </div>
          </Col>
          <Col lg={7}>
            <div>
              <AssistanceForm
                heading={heading}
                description={description}
                form_data={form_data as []}
                terms={terms as []}
                timing={timing}
                city_dropdown={city_dropdown as []}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default NeedAssistance;
