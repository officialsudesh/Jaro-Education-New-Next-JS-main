import ContactForm from "@/components/contact-us/contactform/contactform";
import ContactLocation from "@/components/contact-us/contactlocation/contactlocation";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
interface formItemProps {
  countryName: string;
  address: string;
  telNum: string;
  timings: string;
  currTime: string;
  city_options: optionsProps[];
  preffdomain_options: optionsProps[];
  workexp_options: optionsProps[];
  careertran_options: optionsProps[];
  checkboxes_data: checkProps[];
}
interface checkProps {
  title: string;
}
interface optionsProps {
  value: string;
  label: string;
}
const UniversityListingFrom: React.FC<formItemProps> = ({
  countryName,
  address,
  telNum,
  timings,
  currTime,
  city_options,
  preffdomain_options,
  workexp_options,
  careertran_options,
  checkboxes_data,
}) => {
  // console.log(preffdomain_options, "university_listing_form");
  return (
    <section className="secPad d-lg-block">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <Row className="justify-content-between align-items-baseline">
          <Col md={6} className="pe-5 position-relative">
            <ContactLocation
              countryName={countryName}
              address={address}
              telNum={telNum}
              timings={timings}
              currTime={currTime}
            />
          </Col>
          <Col md={6} className="ps-5">
            <ContactForm
              city_options={city_options}
              preffdomain_options={preffdomain_options}
              careertran_options={careertran_options}
              workexp_options={workexp_options}
              checkboxes_data={checkboxes_data}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default UniversityListingFrom;
