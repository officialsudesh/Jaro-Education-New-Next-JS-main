import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import styles from "./explore.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import TrendingCard from "@/components/trendingcard";
import { MoreCourserProps } from "@/type/universitydetails";

const Courses: React.FC<MoreCourserProps> = ({ coursescard, heading, subheading}) => {
  return (
    <div className="jar-spacing-80 pb-0">
        <Container>
            <Row>
                <Col className="text-center" lg={12}>
                  <h3 className="raleway-ff cmn_title text-center mb-3 mb-md-4">{heading}</h3>
                  <p className="fs-24">{subheading}</p>
                </Col>
            </Row>
        </Container>
        <div className="pt-md-4">
          <Swiper
            className="py-5 jar-slider-fit"
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={45}
            slidesPerView={3}
            centeredSlides={true}
            loop={true}
            breakpoints={{
              320: { 
                slidesPerView: 1.2,
                spaceBetween: 15, // Mobile
              },
              475: { 
                slidesPerView: 1.4,
                spaceBetween: 20, // Small Devices
              },
              768: { 
                slidesPerView: 1.6,
                spaceBetween: 30, // Tablet
              },
              1024: { 
                slidesPerView: 3.1,
                spaceBetween: 45, // Desktop
              },
            }}
            speed={800}
            // autoplay={{ delay: 3000, disableOnInteraction: false }}
            // navigation
            // pagination={{ clickable: true, el: ".custom-pagination12"}}
          >
            {coursescard.map((course, index) => (
              <SwiperSlide key={index}>
                <TrendingCard admissionStatus={course.admission_close_cat} programmName={course.post_title} unviercityName={course.content} courses_duration_text={course.courses_duration_text} duration_years={course.duration_years} application_text={course.application_text} endDate={course.end_date} startDate={course.start_date} ctaLink={course.ctaLink} featureImg={course.featured_image} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
    </div>
  );
};

export default Courses;
