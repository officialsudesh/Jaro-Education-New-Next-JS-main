import Accordian from "@/components/common/accordian";
import { FAQProps } from "@/type/courseDetails";
import React from "react";
import { Col, Container } from "react-bootstrap";

const FAQ: React.FC<FAQProps> = ({ heading_faq, sub_heading_faq, cards }) => {
  return (
    <Container>
      <Col className="mx-auto" md={{ span: 10 }}>
        <div className="mb-4 mb-md-5">
          <h4
            className="fs-24 fw-semibold mb-3 mb-md-2 text-center text-md-start text-uppercase"
            dangerouslySetInnerHTML={{ __html: heading_faq }}
          ></h4>
          <p
            className="fs-16"
            dangerouslySetInnerHTML={{ __html: sub_heading_faq }}
          ></p>
        </div>
        <Accordian items={cards} />
      </Col>
    </Container>
  );
};

export default FAQ;
