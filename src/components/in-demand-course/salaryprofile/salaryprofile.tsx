import React from "react";
import styles from "./salaryprofile.module.scss";
import { Tabs, Tab, Col, Row } from "react-bootstrap";
import { SalaryProps } from "@/type/in-demand-course";
import useAnimateSections from "@/hooks/ScrollAnimate";
import Image from "next/image";

const Salaryprofile: React.FC<SalaryProps> = ({ heading, salarys }) => {
  const animations = [
    {
      selector: ".salary-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.3,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.salaryprofle}`}>
      <div className="container">
        <div className={`${styles.salaryproflebgs}`}>
          <h3 className="fs-24 mb-4 pb-2">{heading}</h3>
          <Tabs
            className="profile__custom__tab"
            defaultActiveKey={salarys[0]?.title}
            id="uncontrolled-tab-example"
          >
            {salarys.map((hiring, index) => (
              <Tab key={index} eventKey={hiring.title} title={hiring.title}>
                <Row className={`${styles.rows} pt-5`}>
                  <Col md={6}>
                    <Image
                      className="w-100"
                      src={hiring.image}
                      width={500}
                      height={500}
                      alt={hiring.title + " image"}
                      title={hiring.title}
                    />
                  </Col>
                  <Col className={`${styles.cols}`} md={6}>
                    <h6 className="pb-1">{hiring.logstitle}</h6>
                    <div className="mt-4 pt-3 d-flex flex-wrap gap-3">
                      {hiring.logos.map((logo, i) => (
                        <Image
                          key={i}
                          src={logo}
                          alt={`Company Logo ${i + 1}`}
                          width={100}
                          className="img-fluid object-fit-cover"
                          height={100}
                        />
                      ))}
                    </div>
                  </Col>
                </Row>
              </Tab>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Salaryprofile;
