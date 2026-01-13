import React, { useRef } from "react";
// import { Container } from "react-bootstrap";
import Arrow from "../../../../public/svgs/trending-arrow.svg";
// import styles from "./trendingcourses.module.scss";
import Image from "next/image";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";
import "swiper/css/navigation";
import TrendingCard from "@/components/trendingcard";
import { TrendingCoursesProps } from "@/type/interface";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";

const TrendingSwiper: React.FC<TrendingCoursesProps> = ({ courses }) => {
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  return (
    <>
      <div className="trending_container">
        <Swiper
          key={courses?.length || "default"}
          slidesPerView={1.3}
          spaceBetween={16}
          centeredSlides={true}
          loop={true}
          speed={1000}
          effect="slide"
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: ".swiper-prev-arrow",
            nextEl: ".swiper-next-arrow",
          }}
          modules={[Autoplay, Navigation]}
          className="trendingSwiper"
          breakpoints={{
            250: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
            360: {
              slidesPerView: 1.3,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 2.5,
              spaceBetween: 15,
            },
            1200: {
              slidesPerView: 2.5,
              spaceBetween: 20,
            },
          }}
        >
          {courses &&
            courses.map((itm, ind) => (
              <SwiperSlide key={ind}>
                <TrendingCard
                  admissionStatus={itm.admission_close_cat}
                  programmName={itm.post_title}
                  unviercityName={itm.content}
                  application_text={itm.application_text}
                  courses_duration_text={itm.courses_duration_text}
                  duration_years={itm.duration_years}
                  endDate={itm.end_date}
                  startDate={itm.start_date}
                  ctaLink={itm.slug}
                  featureImg={itm.featured_image}
                />
              </SwiperSlide>
            ))}
        </Swiper>
        <div className="swiper-arrows d-flex justify-content-center mt-md-5 pt-nd-3 mt-4 pt-2">
          <div
            ref={prevRef}
            className="custom-arrow swiper-prev-arrow me-4 pe-2"
          >
            <Image src={Arrow} alt="Arrow" />
          </div>
          <div ref={nextRef} className="custom-arrow swiper-next-arrow">
            <Image src={Arrow} alt="Arrow" />
          </div>
        </div>
      </div>
    </>
  );
};

export default TrendingSwiper;
