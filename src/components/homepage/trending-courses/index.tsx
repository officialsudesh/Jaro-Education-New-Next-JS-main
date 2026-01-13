// @refresh reset
import { Container } from "react-bootstrap";
import Arrow from "../../../../public/svgs/trending-arrow.svg";
import styles from "./trendingcourses.module.scss";
import Image from "next/image";
// import { Autoplay, Navigation } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import TrendingCard from "@/components/trendingcard";
import { TrendingCoursesProps } from "@/type/interface";
// import TrendingSwiper from "./trendingswiper";
import { useRef } from "react";
import TrendingCard from "@/components/trendingcard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";
import useAnimateSections from "@/hooks/ScrollAnimate";

const TrendingCourses: React.FC<TrendingCoursesProps> = ({
  course_heading,
  short_description,
  courses,
}) => {
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);

  // gsap text loading animation
  const animations = [
    {
      selector: ".trending-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.6,
    }
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.trending_courses} trend secPad trending-element`}>
      <Container className={`${styles.trend_container}`}>
        <h6
          className="ft_36 text-center"
          dangerouslySetInnerHTML={{ __html: `${course_heading}` }}
        ></h6>
        <p className="fs-24 text-center mt-md-4 pt-md-2 mb-md-5 pb-md-4">
          {short_description}
        </p>

        <div className="trending_container">
          <Swiper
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
        {/*           <TrendingSwiper
            courses={courses}
            course_heading={""}
            short_description={""}
          />
      */}
      </Container>
    </section>
  );
};

export default TrendingCourses;
