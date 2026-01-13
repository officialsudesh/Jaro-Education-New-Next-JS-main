"use client";
import React, { useRef, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./keyfutures.module.scss";
import Image from "next/image";
import TrendingSwiper from "@/components/homepage/trending-courses/trendingswiper";
import Link from "next/link";
import { useUniversityListingFilter } from "@/store/university-listing-context";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import RightArrows from "../../../../../public/svgs/awards-right-arrow.svg";
import LeftArrows from "../../../../../public/svgs/awards-left-arrow.svg";
// import Arrow from "../../../../../public/svgs/trending-arrow.svg";
// import { number } from "yup";

interface University {
  slug: string;
  category_image: string;
  catname: string;
  about_feature: string;
  key_features_heading: string;
  courses: coursesData[];
  subText?: {
    key_image: string;
    description_key: string;
  }[];
}

interface UniversitiesKeyFuturesProps {
  universitiesData: University[];
}

export interface coursesData {
  courses_duration_text: string;
  slug: string;
  featured_image: string;
  admission_close_cat: string;
  post_title: string;
  content: string;
  duration_years: string;
  application_text: string;
  start_date: string;
  end_date: string;
}

const UniversitiesKeyFutures: React.FC<UniversitiesKeyFuturesProps> = ({
  universitiesData,
}) => {
  const { setulFilters, ulFilteredData } = useUniversityListingFilter();

  const handleUniversitySearch = (catname: string) => {
    setulFilters((prevFilters) => ({
      ...prevFilters,
      university: [catname],
      specialization: [""],
    }));
  };

  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  // Utility to chunk data into groups of 2 (2 items per column)
  const chunkArray = <T,>(arr: T[], size: number): T[][] => {
    const chunked: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      chunked.push(arr.slice(i, i + size));
    }
    return chunked;
  };

  const universityChunks = chunkArray(universitiesData, 2);
  const [activeCategory, setActiveCategory] = useState(
    universitiesData[0].slug
  );

  const activeUniversity =
    ulFilteredData?.data?.universities?.find(
      (uni) => uni.slug === activeCategory
    ) ||
    universitiesData.find((uni) => uni.slug === activeCategory) || 
    null;

  return (
    <div className={`${styles.keyFutures} secPad`}>
      <Container>
        <div
          className={`justify-content-between position-relative  ${styles.keyFutures__wrapper} `}
         >
          <div className="trending_container d-block arrw-ride">
            <div
              ref={prevRef}
              className="learn-prev-arrow1 "
              aria-label="Previous"
            >
              <Image src={ LeftArrows} alt="Arrow" height={60} width={60} />
            </div>
            <div
              ref={nextRef}
              className="learn-next-arrow1"
              aria-label="Next"
            >
              <Image src={RightArrows} alt="Arrow" height={60} width={60} />
            </div>
          </div>

          <Swiper
            spaceBetween={16}
            speed={500}
            slidesPerView={4}
            slidesPerGroup={4}
            navigation={{
              prevEl: ".learn-prev-arrow1",
              nextEl: ".learn-next-arrow1",
            }}
            modules={[Navigation]}
            className="mySwiper py-3 px-2 parent_main"
            breakpoints={{
              220: { slidesPerView: 1, slidesPerGroup: 1 },
              480: { slidesPerView: 2, slidesPerGroup: 2 },
              768: { slidesPerView: 3, slidesPerGroup: 3 },
              1024: { slidesPerView: 4, slidesPerGroup: 4 },
              1240: { slidesPerView: 5, slidesPerGroup: 5 },
            }}
          >
            {universityChunks.map((chunk, index) => (
              <SwiperSlide key={index} className="d-flex flex-column gap-4">
                {chunk.map((item, subIndex) => {
                  const active = item.slug === activeCategory;

                  return (
                    <div
                      key={subIndex}
                      className="text-center py-2"
                      onClick={() => {
                        handleUniversitySearch(item.slug);
                        setActiveCategory(item.slug);
                      }}
                    >
                      <div
                        className={`
                          ${styles.keyFutures__img}
                          ${active ? styles.active : ""}
                          d-flex align-items-center justify-content-center pointer
                        `}
                      >
                        <figure>
                          <Image
                            src={item.category_image}
                            alt="University Image"
                            height={80}
                            width={150}
                          />
                          <figcaption
                            className="fs-16 mt-2"
                            dangerouslySetInnerHTML={{ __html: item.catname }}
                          />
                        </figure>
                      </div>
                    </div>
                  );
                })}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className={`d-lg-block d-none secPad  ${styles.keyFutures__lists}`}>
          <h5 className="fs-24 fw-semibold mb-5 ">
            {activeUniversity?.about_feature || "Information not available"}
          </h5>

          <Row className="align-items-center">
            <Col lg={1}>
              <h6>{activeUniversity?.key_features_heading || "No Features"}</h6>
            </Col>
            <Col lg={11}>
              <Row className="justify-content-between">
                {activeUniversity?.subText?.length ? (
                  activeUniversity.subText.map((el, inx) => (
                    <Col lg={3} className="text-center px-4" key={inx}>
                      <figure>
                        <Image
                          src={el.key_image}
                          alt="img"
                          height={50}
                          width={50}
                          className="rounded-circle overflow-hidden"
                        />
                        <figcaption className="fs-16 mt-3">
                          {el.description_key}
                        </figcaption>
                      </figure>
                    </Col>
                  ))
                ) : (
                  <p className="text-center text-muted">No key features available</p>
                )}
              </Row>
            </Col>
          </Row>
        </div>

        {/* COURSES SECTION */}
          {activeUniversity?.courses?.length ? (
            <div>
              <TrendingSwiper
                course_heading=""
                short_description=""
                courses={activeUniversity.courses as coursesData[]}
              />
            </div>
          ) : (
            <p className="text-center text-muted">No courses available</p>
          )}

          {/* KNOW MORE BUTTON */}
          {activeUniversity?.slug && (
            <div className="text-center mt-md-5 mt-4">
              <Link
                href={`/our-associations/${activeUniversity.slug}`}
                className="btn btnView col-sm-2 col-6 mx-auto"
              >
                Know More
              </Link>
            </div>
          )}


        {/* <div
          className={`d-lg-block d-none secPad  ${styles.keyFutures__lists}`}
         >
          <h5 className="fs-24 fw-semibold mb-5 ">
            {ulFilteredData.data?.universities?.length > 0 &&
            ulFilteredData.data.universities[0]?.about_feature
              ? ulFilteredData.data.universities[0].about_feature
              : "Information not available"}
          </h5>

          <Row className="align-items-center">
            <Col lg={1}>
              {ulFilteredData.data && (
                <h6 className="">
                  {ulFilteredData.data.universities &&
                  ulFilteredData.data.universities.length > 0
                    ? ulFilteredData.data.universities[0].key_features_heading
                    : "No Features"}
                </h6>
              )}
            </Col>
            <Col lg={11}>
              <Row className="justify-content-between">
                {ulFilteredData.data?.universities?.length > 0 &&
                ulFilteredData.data.universities[0]?.subText?.length > 0
                  ? ulFilteredData.data.universities[0].subText.map(
                      (el, inx) => (
                        <Col lg={3} className="text-center px-4" key={inx}>
                          <div className="">
                            <figure>
                              <Image
                                src={el.key_image}
                                alt="img"
                                height={50}
                                width={50}
                                className="rounded-circle overflow-hidden"
                              />
                              <figcaption className="fs-16 mt-3">
                                {el.description_key}
                              </figcaption>
                            </figure>
                          </div>
                        </Col>
                      )
                    )
                  : null}
              </Row>
            </Col>
          </Row>
        </div>

        {ulFilteredData.data?.universities?.length > 0 &&
        ulFilteredData.data.universities[0]?.courses &&
        ulFilteredData.data.universities[0]?.courses.length > 0 ? (
          <div className="">
            <TrendingSwiper
              course_heading=""
              short_description=""
              courses={ulFilteredData.data.universities[0].courses as []}
            />
          </div>
        ) : (
          <p className="text-center text-muted">No courses available</p>
        )}

        {ulFilteredData.data?.universities?.length > 0 &&
          ulFilteredData.data?.universities?.length > 0 &&
          ulFilteredData.data.universities[0]?.slug && (
            <div className="text-center mt-md-5 mt-4 ">
              <Link
                href={`/our-associations/${ulFilteredData.data.universities[0].slug}`}
                className="btn btnView col-sm-2 col-6 mx-auto"
              >
                Know More
              </Link>
            </div>
          )} */}
      </Container>
    </div>
  );
};

export default UniversitiesKeyFutures;
