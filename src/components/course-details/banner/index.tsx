import CorporateForms from "@/components/corporate-connect/banner/corporate-forms";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Banner from "./university";
import { BannerProps } from "@/type/courseDetails";

const BannerUniversity: React.FC<BannerProps> = ({
  title,
  subtitle,
  logoSrc,
  content,
  description,
  rating,
  enrolled_members_count,
  author_icons,
  enquiry_contact_detail,
  watch_video,
  watch_video_link,
  syllabus_text,
  syllabus_pdf,
  courseformdata
}) => {
  const CorporateFormData = {
    title: "",
    bg_image: "",
    dropdown_data: {
      country_options: [],
      city_options: [],
      program_options: [],
    },
    checkboxes_data: [],
  };

  return (
    <section className="pt-4">
      <Container>
        <Row className="gx-md-5">
          <Col md={6}>
            <Banner
              subtitle={subtitle}
              title={title}
              logoSrc={logoSrc}
              content={content}
              description={description}
              rating={rating}
              enrolled_members_count={enrolled_members_count}
              watch_video={watch_video}
              watch_video_link={watch_video_link}
              syllabus_text={syllabus_text}
              syllabus_pdf={syllabus_pdf}
              enquiry_contact_detail={enquiry_contact_detail}
              author_icons={author_icons}
              image_university={""}
              form_image={""} 
              courseformdata={courseformdata}                         
              />
          </Col>
          <Col md={6}>
            <CorporateForms corporate_formData={CorporateFormData} />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default BannerUniversity;
