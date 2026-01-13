import React from "react";
import {Col, Container, Nav, Row, Tab} from "react-bootstrap";
import Image from "next/image";
import styles from "./industry.module.scss";
import {CorporateIndustryProps} from "@/type/corporateinterface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const CorporateIndustry: React.FC<CorporateIndustryProps> = ({
  heading,
  subheading,
  sectors_heading,
  industry_tabs,
}) => {
  //gsap text loading animation script
  const animations = [
    {
      selector: ".industry-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.corporate_industry} industry-element secPad`}>
      <Container className={`${styles.industry_container}`}>
        <Row>
          <Col lg={6}>
            <h3
              className="ft_64 raleway-ff"
              dangerouslySetInnerHTML={{__html: `${heading}`}}></h3>
            <p>{subheading}</p>
          </Col>
          <Col lg={6}>
            <Tab.Container id="left-tabs-example" defaultActiveKey="first0">
              <Row>
                <Col sm={6}>
                  <div className={`${styles.sectors_tab}`}>
                    <h6>{sectors_heading}</h6>
                    {industry_tabs.map((tabItem, index) => (
                      <>
                        <Nav
                          key={index}
                          variant="pills"
                          className="flex-column">
                          <Nav.Item>
                            <Nav.Link
                              className={`${styles.sectors_link}`}
                              eventKey={`first${index}`}>
                              {tabItem.sectors_names}
                            </Nav.Link>
                          </Nav.Item>
                        </Nav>
                      </>
                    ))}
                  </div>
                </Col>
                <Col sm={6}>
                  {industry_tabs.map((tabItem, index) => (
                    <>
                      <Tab.Content>
                        <Tab.Pane eventKey={`first${index}`}>
                          <Image
                            className={`${styles.sector_image}`}
                            width={364}
                            height={600}
                            src={tabItem.sectorsimgs}
                            alt="Jaro Education"
                          />
                        </Tab.Pane>
                      </Tab.Content>
                    </>
                  ))}
                </Col>
              </Row>
            </Tab.Container>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default CorporateIndustry;
