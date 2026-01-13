import React from "react";
import { StepsProps } from "@/type/career";
import { Col, Container } from "react-bootstrap";
import styles from "./Hiringprocess.module.scss"

const HiringProcess: React.FC<StepsProps> = ({ heading, subheading, process }) => {

  return (
    <section className="jar-spacing-80 pt-2 pt-md-4">
        <Container>
            <Col className="mx-auto" md={11}>
            <div className={`${styles['jar-step-grid']} align-items-center`}>
                <div className={`${styles['jar-step-grid__lead-cnt']}`}>
                    <h3 className="raleway-ff ft_36 blue_clr mb-3 mb-md-4 pb-md-2 text-md-start text-center">{heading}</h3>
                    <p className="fs-24 jar-clr-6d">{subheading}</p>
                </div>
                <div className={`${styles['jar-step-grid__list']}`}>
                    {process.map((step, index) => ( 
                        <div className={`${styles['jar-step-grid__list-item']}`} key={index}>
                            <span className={`${styles['jar-step-grid__number']} raleway-ff mb-2`}>{step.numbers}</span>
                            <p className={`${styles['jar-step-grid__des']} fs-20`}>{step.titles}</p>
                        </div>
                    ))}
                </div>
            </div>
            </Col>
        </Container>
    </section>
  );
};

export default HiringProcess;
