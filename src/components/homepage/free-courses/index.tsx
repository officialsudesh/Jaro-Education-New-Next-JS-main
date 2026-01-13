import React from "react";
import { Container } from "react-bootstrap";
// import CourseOne from "../../../../public/images/coursesOne.png";
// import Clock from "../../../../public/svgs/courses-clock.svg";
// import Image from "next/image";
// import styles from "../free-courses/freecourses.module.scss";
// import { BlogBanner } from "./ScrollAnimation";
import Link from "next/link";
import SectionTitle from "../common-heading";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import FreeCourseAnimation from "./scrollanimations";
import { CourseCard } from "./scrollanimations/freeCards";
import styles from "../free-courses/freecourses.module.scss";

interface Course {
  post_title: string;
  // course_cat: string;
  tags: string;
  wait_cta_link_text: string;
  wait_cta_url: string;
  featured_image: string;
  degree_text: string;
  specialization_category: string;
  duration_years: string;
}

interface freeProps {
  freeCourseData: Course[];
  heading: string;
}

const FreeCourses = ({ freeCourseData, heading }: freeProps) => {
  if (!freeCourseData || freeCourseData.length === 0) {
    return null;
  }

  return (
    <>
      {/* <BlogBanner /> */}
      <FreeCourseAnimation
        heading={heading}
        cardsAnimationData={freeCourseData as []}
      />
      <section
        className={`${styles.free_courses_response} free-courses-element d-lg-none d-block secPad`}
      >
        <Container className="tertiary-container pe-0">
          <SectionTitle titletext={heading} />

          <Swiper
            slidesPerView={1.2}
            spaceBetween={16}
            navigation={false}
            loop={true}
            className="mySwiper mySwiperResponse"
          >
            {freeCourseData.map((course, index) => (
              <SwiperSlide key={index}>
                <CourseCard
                  title={course.post_title}
                  courseType={course.tags}
                  duration={course.duration_years}
                  ctaName={course.wait_cta_link_text}
                  ctaLink={course.wait_cta_url}
                  imageSrc={course.featured_image}
                  degreeCourse={course.specialization_category}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="text-center mt-md-5">
            <Link href={"/free-online-courses"} className="btnBlueOrg">
              <span className="labelUp">View All Courses</span>
              <span className="labelUp">View All Courses</span>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
};

export default FreeCourses;
