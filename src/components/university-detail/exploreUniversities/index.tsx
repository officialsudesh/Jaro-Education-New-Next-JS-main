import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./explore.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import TrendingCard from "@/components/trendingcard";
import Link from "next/link";
import { MoreCourserProps } from "@/type/universitydetails";

const ExploreUniversities: React.FC<MoreCourserProps> = ({ coursescard, heading, cta_url, cta_link_text}) => {
  return (
    <div className="jar-spacing-80 pb-0">
        <Container>
            <Row>
                <Col lg={12} className={`${styles['jar-inline-content']} mx-auto`}>
                  <h3 className="raleway-ff cmn_title text-center mb-0">{heading}</h3>
                  <Link className="fs-24 raleway-ff jar-tarnary-black d-none d-md-block" href={cta_url as string}>{cta_link_text}</Link>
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

export default ExploreUniversities;
