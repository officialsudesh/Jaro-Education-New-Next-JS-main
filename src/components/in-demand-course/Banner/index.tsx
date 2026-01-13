import Banner from "@/components/course-details/banner/university";
import CoursesDetailsForm from "@/components/forms/coursesdetailsform";
import FreeCurseDetaisForm from "@/components/forms/free-course-detail-form";
import { BannerProps } from "@/type/courseDetails";
import { usePathname } from "next/navigation";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const BannerDemand: React.FC<BannerProps> = ({
  title,
  subtitle,
  logoSrc,
  rating,
  enrolled_members_count,
  author_icons,
  enquiry_contact_detail,
  watch_video,
  watch_video_link,
  syllabus_text,
  syllabus_pdf,
  description,
  courseformdata,
}) => {
  const pathname = usePathname(); // "/free-online-courses/javascript-basics"
  const segments = pathname.split("/").filter(Boolean);
  const baseRoute = segments[0];
  console.log(baseRoute, "free-online-courses");
  return (
    <section className="pt-4 position-relative">
      <div className="leftgradient h-100"></div>

      <Container>
        <Row className="gx-md-5">
          <Col lg={6}>
            <Banner
              title={title}
              subtitle={subtitle}
              logoSrc={logoSrc}
              rating={rating}
              watch_video={watch_video}
              watch_video_link={watch_video_link}
              syllabus_text={syllabus_text}
              syllabus_pdf={syllabus_pdf}
              author_icons={author_icons}
              enrolled_members_count={enrolled_members_count}
              enquiry_contact_detail={enquiry_contact_detail}
              description={description}
              form_image={""}
              image_university={""}
              courseformdata={courseformdata}
            />
          </Col>
           
          <Col lg={6} className="mb-md-0 mb-4">
            {baseRoute === "free-online-courses" ? (
              <FreeCurseDetaisForm courseformdata={courseformdata} />
            ) : (
              <CoursesDetailsForm courseformdata={courseformdata} />
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default BannerDemand;
