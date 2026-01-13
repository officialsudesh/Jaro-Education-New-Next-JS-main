import React from "react";
import styles from "./upskills.module.scss";
import { Col, Container, Nav, Row, Tab } from "react-bootstrap";
import Image from "next/image";
// import useAnimateSections from "@/hooks/ScrollAnimate";
// import gifImg from "../../../../public/images/saveGif.webp";

interface upskillsProps {
  heading: string;
  subheading: string;
  tabsArr: tabsList[];
}

interface tabsList {
  image: string;
  skill_description: string;
  skille_title: string;
}

const Upskills = ({ heading, subheading, tabsArr }: upskillsProps) => {
  // const animations = [
  //   {
  //     selector: ".jsupskills-element",
  //     yOffset: 100,
  //     duration: 1.5,
  //     delay: 0.4,
  //   },
  // ];

  // useAnimateSections(animations);
  return (
    <section className={`secPad ${styles.upskills}`}>
      <Container>
        <div className={styles.text_wrap}>
          <h4
            className={`text-center ft_64 mb-3 jsupskills-element`}
            dangerouslySetInnerHTML={{ __html: `${heading}` }}
          ></h4>
          <p
            className={`text-center fs-24 mb-4 pb-2 jsupskills-element ${styles.subtxt}`}
          >
            {subheading}
          </p>

          <Tab.Container defaultActiveKey="first0">
            <Row className="align-items-center flex-lg-row  flex-column-reverse">
              <Col lg={4}>
                <Tab.Content>
                  {tabsArr &&
                    tabsArr.map((itm, inx) => (
                      <>
                        <Tab.Pane eventKey={`first${inx}`}>
                          <figure className="text-center jsupskills-element">
                            <Image
                              src={itm.image}
                              alt="gif"
                              height={200}
                              width={300}
                              className="img-fluid"
                            />
                          </figure>
                        </Tab.Pane>
                      </>
                    ))}
                </Tab.Content>
              </Col>
              <Col lg={8} className="mb-4 pb-3 mb-lg-0 pb-lg-0">
                <Nav variant="" className="flex-column upskils-tab">
                  {tabsArr &&
                    tabsArr.map((itm, inx) => (
                      <>
                        <Nav.Link
                          eventKey={`first${inx}`}
                          key={inx}
                          className="bg-transparent p-0 border-0 jsupskills-element"
                        >
                          {" "}
                          <div
                            className={`ps-2 d-flex border-0  align-items-center  gap-4  mb-3 left-brdr`}
                          >
                            <span
                              className={`d-flex leftspan align-items-center justify-content-center flexnone ${styles.markers} ${styles.b_left}`}
                            >
                              {inx + 1}
                            </span>
                            <div className={`${styles.d_card} border-0 w-100`}>
                              <p className={`${styles.quote} fs-16 fw-bold`}>
                                {itm.skille_title}
                              </p>
                              <span className={`fs-14 ${styles.quote_sub}`}>
                                {itm.skill_description}
                              </span>
                            </div>
                          </div>
                        </Nav.Link>{" "}
                      </>
                    ))}
                </Nav>
              </Col>
            </Row>
          </Tab.Container>
        </div>
      </Container>
    </section>
  );
};

export default Upskills;
