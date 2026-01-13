import React from "react";
// import CourseOne from "../../../../public/images/coursesOne.png";
// import Clock from "../../../../public/svgs/courses-clock.svg";
// import Image from "next/image";
// import styles from "../free-courses/freecourses.module.scss";
// import { BlogBanner } from "./ScrollAnimation";
import { Container } from "react-bootstrap";
import SectionTitle from "../common-heading";
// import styles from "./testimonial.module.scss";

const TesimonialSec = () => {
  return (
    <>
      <section className="free-courses-element secPad">
        <Container className="pe-0">
          <SectionTitle titletext="Success Stories" />
          <div>
            <iframe
              id="testimonialto-9b70b60d-a16d-4051-be55-edf81805e734"
              src="https://embed-v2.testimonial.to/w/jaro-education-reviews?id=9b70b60d-a16d-4051-be55-edf81805e734"
              frameBorder={0}
              scrolling="no"
              width="100%"
              height={800}
            />
          </div>
        </Container>
      </section>
    </>
  );
};

export default TesimonialSec;
