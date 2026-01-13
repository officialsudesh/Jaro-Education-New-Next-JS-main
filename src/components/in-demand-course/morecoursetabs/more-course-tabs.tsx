import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./morecourse.module.scss";
import { Tab, Tabs } from "react-bootstrap";
import TrendingCard from "@/components/trendingcard";
import Link from "next/link";
import Image from "next/image";
import Arrow from "../../../../public/svgs/trending-arrow.svg";
import { MoreCourserPropsTabs } from "@/type/in-demand-course";
import useAnimateSections from "@/hooks/ScrollAnimate";

const Morecoursetabs: React.FC<MoreCourserPropsTabs> = ({
  tabstaxonomy,
  heading,
  cta_text,
  cta_url,
}) => {
  // console.log(tabstaxonomy, "universitytabs");
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);

  const animations = [
    {
      selector: ".more-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.3,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.morecousetabs}`}>
      <div className="container px-md-3 px-0">
        <div className="d-flex justify-content-between align-items-center mb-4 pb-2 px-md-0 mx-md-0 mx-md-2">
          <h2 className="text-md-start text-center">{heading}</h2>
          <Link
            className={`${styles.viewmore} d-md-block d-none`}
            href={cta_url || "#"}
          >
            {cta_text}
          </Link>
        </div>
        <Tabs
          className="custom__tab border-0 p-0 mb-3 w-100"
          defaultActiveKey={
            tabstaxonomy.length > 0 ? tabstaxonomy[0].taxonomys : "home"
          }
          id="uncontrolled-tab-example"
        >
          {tabstaxonomy.map((el, tabIndex) => (
            <Tab
              className={styles.itemsss}
              eventKey={el.taxonomys}
              title={el.taxonomys}
              key={tabIndex}
            >
              <Swiper
                className="py-4 my-3 jar-slider-fit"
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={45}
                slidesPerView={3}
                effect="slide"
                loop={true}
                navigation={{
                  prevEl: ".swiper-prev-arrow",
                  nextEl: ".swiper-next-arrow",
                }}
                breakpoints={{
                  320: {
                    slidesPerView: 1.3,
                    spaceBetween: 15,
                    centeredSlides: true,
                  }, // Mobile
                  475: { slidesPerView: 1.3, spaceBetween: 20 }, // Small Devices
                  768: { slidesPerView: 1.3, spaceBetween: 30 }, // Tablet
                  1024: { slidesPerView: 2.9, spaceBetween: 45 }, // Desktop
                }}
                speed={800}
              >
                {el.taxonomyselections.map((course, index) => (
                  <SwiperSlide key={index}>
                    <TrendingCard
                      admissionStatus={course.admission_close_cat}
                      programmName={course.title}
                      unviercityName={course.content}
                      courses_duration_text={course.courses_duration_text}
                      duration_years={course.duration_years}
                      application_text={course.application_text}
                      endDate={course.end_date}
                      startDate={course.start_date}
                      ctaLink={course.bootcamp_cta_url || course.slug}
                      ctaName={course.bootcamp_cta_link_text}
                      featureImg={course.featured_image}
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
            </Tab>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Morecoursetabs;
