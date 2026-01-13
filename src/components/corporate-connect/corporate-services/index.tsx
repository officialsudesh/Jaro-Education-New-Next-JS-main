"use client";
import React from "react";
import {Col, Container, Nav, Row, Tab} from "react-bootstrap";
import CountUp from "react-countup";
import Image from "next/image";
import Popular from "../../../../public/svgs/popular-icon.svg";
import styles from "./ourservices.module.scss";
import {OurServicesProps} from "@/type/corporateinterface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const Services: React.FC<OurServicesProps> = ({heading, subheading, tabs}) => {
  //gsap text loading animation script
  const animations = [
    {
      selector: ".services-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
    {
      selector: ".para-element",
      yOffset: 100,
      duration: 1.2,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.our_services} services-element secPad `}>
      <Container className="tertiary-container">
        <h3
          className="ft_64 raleway-ff fw-semibold text-center"
          dangerouslySetInnerHTML={{__html: `${heading}`}}></h3>
        <p className={`${styles.wide_paraz}`}>{subheading}</p>
        <Tab.Container id="left-tabs-example" defaultActiveKey="first0">
          <Row>
            <Col sm={4} className="mb-4  mb-md-0 pb-md-0">
              {tabs.map((tabItem, index) => (
                <>
                  <Nav
                    key={index}
                    variant="pills"
                    className={`${styles.services_tab_pills} position-realtive flex-column`}>
                    <Nav.Item className="position-relative">
                      {tabItem.tabs_tags && (
                        <span className={`${styles.popular_label}`}>
                          <Image
                            className="me-2"
                            src={Popular}
                            alt="popular Jaro Education"
                          />
                          {tabItem.tabs_tags}
                        </span>
                      )}
                      <Nav.Link
                        className={`${styles.services_tab_link}`}
                        eventKey={`first${index}`}>
                        {tabItem.tabstitles}
                      </Nav.Link>
                    </Nav.Item>
                  </Nav>
                </>
              ))}
            </Col>
            <Col sm={7} className="offset-lg-1">
              {tabs.map((tabContent, index) => (
                <Tab.Content key={index} className="position-relative">
                  <Tab.Pane eventKey={`first${index}`}>
                    {tabContent.content.map((itm) => (
                      <>
                        <div>
                          <Row className="d-flex flex-wrap align-items-center">
                            <Col
                              xs={6}
                              lg={4}
                              className="order-1 order-md-1 mb-3 pb-2 mb-md-4 pb-md-3">
                              <div className={`${styles.years_counter}`}>
                                <h6 className="para-element">
                                  <CountUp
                                    start={0}
                                    end={Number(itm.content_num)}
                                    duration={5}
                                    scrollSpyOnce={true}
                                    enableScrollSpy={true}
                                    useIndianSeparators={true}
                                    scrollSpyDelay={500}
                                  />
                                </h6>
                                <p className="para-element">
                                  {itm.content_titles}
                                </p>
                              </div>
                            </Col>
                            <Col
                              xs={12}
                              lg={8}
                              className="order-3 order-md-2 mb-3 mb-md-4 pb-md-3">
                              <p
                                className={`${styles.lightblue_para} para-element`}>
                                {itm.content_description}
                              </p>
                            </Col>
                            <Col xs={12} lg={6} className="order-4 order-md-3">
                              <Image
                                className="w-100 para-element"
                                width={332}
                                height={272}
                                src={itm.content_images}
                                alt="service supporter Jaro Education"
                              />
                            </Col>
                            <Col
                              xs={6}
                              lg={6}
                              className="order-2 order-md-4 mb-3 mb-md-0 pb-2 pb-md-0">
                              <div className={`${styles.years_counter}`}>
                                <h6 className="para-element">
                                  <CountUp
                                    start={0}
                                    end={Number(itm.content_pers)}
                                    duration={5}
                                    scrollSpyOnce={true}
                                    enableScrollSpy={true}
                                    useIndianSeparators={true}
                                    scrollSpyDelay={500}
                                  />
                                  {itm.percentages_suffix}
                                </h6>
                                <p className="para-element">
                                  {itm.content_pers_titles}
                                </p>
                              </div>
                            </Col>
                          </Row>
                        </div>
                      </>
                    ))}
                  </Tab.Pane>
                </Tab.Content>
              ))}
            </Col>
          </Row>
        </Tab.Container>
      </Container>
    </section>
  );
};

export default Services;
