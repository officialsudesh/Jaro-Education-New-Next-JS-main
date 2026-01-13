import React, { useEffect } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { CourseCard } from "./freeCards";
import styles from "../freecourses.module.scss";

// Define the Course type
interface Course {
  post_title: string;
  tags: string;
  wait_cta_link_text: string;
  wait_cta_url: string;
  featured_image: string;
  specialization_category: string;
  duration_years: string;
}

// Define the props for the FreeScrollRight component
interface FreeScrollRightProps {
  coursesArr: Course[];
  shouldAnimate: boolean;
}

gsap.registerPlugin(ScrollTrigger);

export const FreeScrollRight: React.FC<FreeScrollRightProps> = ({
  coursesArr,
  shouldAnimate,
}) => {
  // console.log(coursesArr, "coursesArr");

  useEffect(() => {
    if (shouldAnimate) {
      gsap.set(".right-column", { y: "-15%" });
      gsap.to(".right-column", {
        y: "-70%",
        duration: 5,
        scrollTrigger: {
          trigger: ".scrollright-cards",
          start: "top 20%",
          end: "bottom 0%",
          scrub: 1.5,
          pin: true,
        },
      });
    }
  }, [shouldAnimate]);

  return (
    <div
      className="scrollright-cards"
      style={{ height: "600px", overflow: "hidden" }}
    >
      <ul className={`right-column infinite-scroll ${styles.rightCards}`}>
        {coursesArr.map((course, index) => (
          <li key={index}>
            <CourseCard
              title={course.post_title}
              courseType={course.tags}
              duration={course.duration_years}
              ctaName={course.wait_cta_link_text}
              ctaLink={course.wait_cta_url}
              imageSrc={course.featured_image}
              degreeCourse={course.specialization_category}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
