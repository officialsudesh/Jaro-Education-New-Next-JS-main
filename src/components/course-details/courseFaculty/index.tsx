import React, {useEffect, useRef,} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import FacultyCard from "./FacultyCard";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FacultySliderProps } from "@/type/courseDetails";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./FacultySlider.module.scss";

const FacultySlider: React.FC<FacultySliderProps> = ({ posts, heading }) => {

  const swiperContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = swiperContainerRef.current?.querySelector(".swiper-wrapper");

    if (wrapper && typeof window !== "undefined") {
      if (window.innerWidth >= 768) {
        wrapper.classList.remove("justify-content-center", "justify-content-start");

        if (posts.length <= 3) {
          wrapper.classList.add("justify-content-center");
        } else {
          wrapper.classList.add("justify-content-start");
        }
      } else {
        wrapper.classList.remove("justify-content-center", "justify-content-start");
      }
    }
  }, [posts.length]);
  

  return (
    <Container>
      <Row>
        <Col lg={10} className="mx-auto">
          <h3 className="raleway-ff blue_clr cmn_title text-center mb-md-0">
            {heading}
          </h3>
          <div
            ref={swiperContainerRef}
            className={`${styles.sliderContainer} facuiltyContainer text-center custom-pagination`}
          >
            <Swiper
                speed={600}
                loop={true}
                modules={[Navigation, Pagination, Autoplay]}
                pagination={{ clickable: true }}
                className='mySwiper'
                breakpoints={{
                  360: { slidesPerView: 1 },
                  768: { slidesPerView: 3 },
                  1024: { slidesPerView: 4, spaceBetween: 20 },
                }}
            >
              {posts.map((faculty, index) => (
                <SwiperSlide className="h-auto py-md-5" key={index}>
                  <FacultyCard
                    post_title={faculty.post_title}
                    designation={faculty.designation}
                    featured_image={faculty.featured_image}
                    content={faculty.content}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="custom-pagination text-center mt-3 mt-md-0"></div>
        </Col>
      </Row>
    </Container>
  );
};

export default FacultySlider;
