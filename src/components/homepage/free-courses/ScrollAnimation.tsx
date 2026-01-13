import React, { useEffect, useState, useCallback } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import Image from "next/image";
// import CourseOne from "../../../../public/images/coursesOne.png";
import Clock from "../../../../public/svgs/courses-clock.svg";
import Link from "next/link";
import SectionTitle from "../common-heading";
import { JSX } from "react/jsx-runtime";
import styles from "../free-courses/freecourses.module.scss";


interface Course {
  title: string;
  duration: string;
  courseType: string;
  imageSrc: string;
  link: string;
}
const courses: Course[] = [
  {
    title: "Python for Data Analysis",
    duration: "2 Hours",
    courseType: "Degree Course",
    imageSrc: "/images/coursesOne.png",
    link: "https://learn.jaroeducation.com/",
  },
  {
    title: "AI for Beginners",
    duration: "2 Hours",
    courseType: "Degree Course",
    imageSrc: "/images/coursesOne.png",
    link: "https://learn.jaroeducation.com/",
  },
  {
    title: "Performance Marketing",
    duration: "2 Hours",
    courseType: "Degree Course",
    imageSrc: "/images/coursesOne.png",
    link: "https://learn.jaroeducation.com/",
  },
  {
    title: "E-commerce Marketing",
    duration: "2 Hours",
    courseType: "Degree Course",
    imageSrc: "/images/coursesOne.png",
    link: "https://learn.jaroeducation.com/",
  },
];
export const BlogBanner: React.FC = () => {
  gsap.registerPlugin(ScrollTrigger);
  const [leftColumnItems, setLeftColumnItems] = useState<JSX.Element[]>([]);
  const [rightColumnItems, setRightColumnItems] = useState<JSX.Element[]>([]);

  const createCard = useCallback(
    (course: Course, index: number) => (
      <li
        key={index}
        className={`scroll-card ${index === 0 ? "first-card" : ""} ${
          index === courses.length - 1 ? "last-card" : ""
        }`}
      >
        <Card className="mb-md-4 pb-md-2 border-0">
          <Image src={course.imageSrc} alt="course" width={500} height={300} />
          <Card.Body className={`${styles.course_body}`}>
            <span>Online Course</span>
            <p>{course.title}</p>
            <ul className="d-flex mb-3">
              <li>
                <Image
                  className="me-2"
                  src={Clock}
                  alt="Hours"
                  width={20}
                  height={16}
                />
                {course.duration}
              </li>
              <li>
                <Image
                  className="me-2"
                  src={Clock}
                  alt="duration"
                  width={16}
                  height={16}
                />
                {course.courseType}
              </li>
            </ul>
            <Link href={course.link} target={"_blank"}>
              Join Wait List
            </Link>
          </Card.Body>
        </Card>
      </li>
    ),
    []
  );

  useEffect(() => {
    const cards = courses.map((course, index) => createCard(course, index));
  
    setLeftColumnItems([...cards]);
    setRightColumnItems([...cards]);
  
    // Register ScrollTrigger animations
    gsap.to(".free-Courses", {
      scrollTrigger: {
        trigger: ".free-Courses",
        start: "top 20%",
        end: "bottom center",
        pin: true,
        scrub: 1,
      },
    });
  
    gsap.set(".left-column", { y: "-15%" });
    gsap.set(".right-column", { y: "-15%" });
  
    gsap.to(".left-column", {
      y: "-50%",
      duration: 5,
      scrollTrigger: {
        trigger: ".scroll-cards",
        start: "top center",
        end: "bottom center",
        scrub: 1.5,
      },
    });
  
    gsap.to(".middle-column", {
      y: "-60%",
      duration: 5,
      scrollTrigger: {
        trigger: ".scroll-cards",
        start: "top center",
        end: "bottom center",
        scrub: 1.5,
      },
    });
  
    gsap.to(".right-column", {
      y: "-50%",
      duration: 5,
      scrollTrigger: {
        trigger: ".scroll-cards",
        start: "top center",
        end: "bottom center",
        scrub: 1.5,
      },
    });
  
    // Handle responsive adjustments
    const handleResize = () => {
      if (window.innerWidth <= 767) {
        gsap.set(".left-column, .middle-column, .right-column", {
          y: 0,
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          pin: false,
        });
      } else {
        gsap.set(".left-column, .middle-column, .right-column", { y: "-15%" });
      }
    };
  
    window.addEventListener("resize", handleResize);
    handleResize();
  
    // 🛑 Cleanup function to remove ScrollTrigger animations on unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill()); // Kill all ScrollTrigger instances
      gsap.globalTimeline.clear(); // Clear all GSAP animations
      window.removeEventListener("resize", handleResize); // Remove resize listener
    };
  }, [createCard]);
  

  return (
    <section className={`${styles.free_component} free-Courses secPad`}>
      <Container className="tertiary-container">
        <SectionTitle titletext={"Free <span>Courses</span>"} />
        <div
          className="scroll-cards"
          style={{ height: "500px", overflow: "hidden" }}
        >
          <Row>
            <Col>
              <Row className={styles.courseComponent}>
                <Col lg={4}>
                  <ul className="left-column infinite-scroll">
                    {leftColumnItems}
                  </ul>
                </Col>
                <Col lg={4}>
                  <ul className="middle-column infinite-scroll">
                    {leftColumnItems}
                  </ul>
                </Col>
                <Col lg={4}>
                  <ul className="right-column infinite-scroll">
                    {rightColumnItems}
                  </ul>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};
