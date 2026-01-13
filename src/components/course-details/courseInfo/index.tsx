import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./morecourses/morecourse.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import TrendingCard from "@/components/trendingcard";
import { MoreCourserProps } from "@/type/courseDetails";
import Link from "next/link";

const MoreCourses: React.FC<MoreCourserProps> = ({ coursescard, heading, cta_text, cta_url}) => {
  return (
    <div className="jar-spacing-80 pb-0">
        <Container>
            <Row>
                <Col lg={12} className={`${styles['jar-inline-content']} mx-auto`}>
                  <h3 className="raleway-ff cmn_title text-center mb-0">{heading}</h3>
                  <Link className="fs-24 raleway-ff jar-tarnary-black d-none d-md-block jar-font-bold" href={cta_url}>{cta_text}</Link>
                </Col>
            </Row>
        </Container>
        <div className={`${styles.sliderContainer}`}>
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
                slidesPerView: 3.4,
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
                <TrendingCard admissionStatus={course.admissionStatus} programmName={course.programmName} unviercityName={course.unviercityName} courses_duration_text={course.courses_duration_text} duration_years={course.duration_years} application_text={course.application_text} endDate={course.endDate} startDate={course.startDate} ctaLink={course.ctaLink} featureImg={course.featureImg}  />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
    </div>
  );
};

export default MoreCourses;
