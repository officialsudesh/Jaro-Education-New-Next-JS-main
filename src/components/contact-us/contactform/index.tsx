import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import ContactVideo from "../contactvideo/contactvideo";
import ContactForm from "./contactform";
import ContactLocation from "../contactlocation/contactlocation";
import useAnimateSections from "@/hooks/ScrollAnimate";
interface formItemProps {
  countryName: string;
  addres: string;
  telNum: string;
  timmings: string;
  videourl: string;
  thumbnail: string;
  contact_form_data: {
    city_options: optionsProps[];
    preffdomain_options: optionsProps[];
    careertran_options: optionsProps[];
    workexp_options: optionsProps[];
    checkboxes_data: checkboxProps[];
  };
}
interface optionsProps {
  value: string;
  label: string;
}
interface checkboxProps {
  title: string;
}
const FormSection = ({
  countryName,
  addres,
  telNum,
  timmings,
  videourl,
  thumbnail,
  contact_form_data,
}: formItemProps) => {
  //gsap text animation
  const animations = [
    {
      selector: ".jsForm-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  const [currTime, setCurrTime] = useState("");
  // console.log(contact_form_data, "contact_form_datacontact_form_data");
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const formattedTime = `${hours % 12 || 12}:${minutes
        .toString()
        .padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
      setCurrTime(formattedTime);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 60000); // Update every minute
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="secPad jsForm-element">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <Row className="justify-content-between">
          <Col lg={6}>
            <ContactForm
              city_options={contact_form_data.city_options}
              preffdomain_options={contact_form_data.preffdomain_options}
              careertran_options={contact_form_data.careertran_options}
              workexp_options={contact_form_data.workexp_options}
              checkboxes_data={contact_form_data.checkboxes_data}
            />
            <ContactLocation
              countryName={countryName}
              address={addres}
              telNum={telNum}
              timings={timmings}
              currTime={currTime}
            />
          </Col>
          <Col lg={4} className="d-lg-block d-none">
            <ContactVideo videourl={videourl} thumbanil={thumbnail} />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default FormSection;
