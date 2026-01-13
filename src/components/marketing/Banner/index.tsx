// import CorporateForms from "@/components/corporate-connect/banner/corporate-forms";
import Banner from "@/components/course-details/banner/university";
import { BannerProps } from "@/type/courseDetails";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import CoursesDetailsForm from "@/components/forms/coursesdetailsform";
// import CorporateForms from "@/components/corporate-connect/banner/corporate-forms";

const BannerDemand: React.FC<BannerProps> = ({
  partners_logs,
  logs_title,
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
  courseformdata,
}) => {
  console.log("BannerDemand Props:", { partners_logs });
  return (
    <section className="pt-4 position-relative">
      <div className="leftgradient h-100"></div>

      <Container>
        <Row className="gx-md-5">
          <Col md={6}>
            <Banner
              partners_logs={partners_logs}
              logs_title={logs_title}
              author_icons={author_icons}
              title={title}
              subtitle={subtitle}
              logoSrc={logoSrc}
              rating={rating}
              watch_video={watch_video}
              watch_video_link={watch_video_link}
              syllabus_text={syllabus_text}
              syllabus_pdf={syllabus_pdf}
              enrolled_members_count={enrolled_members_count}
              enquiry_contact_detail={enquiry_contact_detail}
              description={""}
              form_image={""}
              image_university={""}
              courseformdata={courseformdata}
            />
            <div className="px-md-5 mx-md-4">
              <h5 className="fs-24 fw-bold mb-3" style={{ color: "#4E4D4D" }}>
                {logs_title}
              </h5>
              <Swiper
                loop={true}
                speed={5000}
                modules={[Autoplay]}
                autoplay={{
                  delay: 0,
                  disableOnInteraction: false,
                }}
                className="mySwiper corporate_banner_swiper"
                breakpoints={{
                  250: {
                    slidesPerView: 3.2,
                    spaceBetween: 20,
                    centeredSlides: true,
                  },
                  768: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                  },
                  1024: {
                    slidesPerView: 4.1,
                    spaceBetween: 30,
                  },
                }}
              >
                {partners_logs && partners_logs.length > 0 ? (
                  partners_logs.map((bannerLogo, index) => (
                    <SwiperSlide key={index}>
                      <Image
                        width={75}
                        height={40}
                        src={bannerLogo.logos}
                        alt="elmhurst"
                      />
                    </SwiperSlide>
                  ))
                ) : (
                  <p>No logos available</p>
                )}
              </Swiper>
            </div>
          </Col>
          <Col md={6}>
            <CoursesDetailsForm courseformdata={courseformdata} />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default BannerDemand;
