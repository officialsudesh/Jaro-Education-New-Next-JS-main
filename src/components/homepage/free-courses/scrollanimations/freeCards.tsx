import React from "react";
import { Card } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import styles from "../../free-courses/freecourses.module.scss";
import Clock from "../../../../../public/svgs/courses-clock.svg";
import CategoryCourse from "../../../../../public/svgs/category-course.svg";

interface CourseCardProps {
  courseType: string;
  title: string;
  duration: string;
  ctaName: string;
  ctaLink: string;
  imageSrc: string;
  degreeCourse: string;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  title,
  duration,
  courseType,
  ctaName,
  ctaLink,
  imageSrc,
  degreeCourse,
}) => {
  return (
    <Card className={`mb-md-4 pb-md-2 border-0 ${styles.course_card}`}>
      <Image src={imageSrc} alt="course" width={500} height={300} />
      <Card.Body className={`${styles.course_body} free-course-body`}>
        <span>{courseType}</span>
        <p dangerouslySetInnerHTML={{ __html: `${title}` }} />
        <ul className="d-flex mb-3">
          <li>
            <Image
              className="me-2"
              src={Clock}
              alt="Hours"
              width={16}
              height={16}
            />
            {duration}
          </li>
          <li>
            <Image
              className="me-2"
              src={CategoryCourse}
              alt="Duration"
              width={16}
              height={16}
            />
            {degreeCourse}
          </li>
        </ul>
        <Link href={ctaLink || ""}>
          {ctaName}
        </Link>
      </Card.Body>
    </Card>
  );
};
