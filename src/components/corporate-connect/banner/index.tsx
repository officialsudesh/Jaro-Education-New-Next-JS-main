import React, {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {Button, Col, Container, Figure, Modal, Row} from "react-bootstrap";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay} from "swiper/modules";
import "swiper/css";
import ExploreUniversityArrow from "../../../../public/svgs/explore-univ-arrow.svg";
// import College from '../../../../public/svgs/college.svg';
// import AxisBank from '../../../../public/svgs/axis-bank.svg';
// import CorporateForms from "./corporate-forms";
// import VideoBanner from '../../../../public/images/video-banner-icon.png';
import styles from "./banner.module.scss";
import BannerVideo from "./banner-video";
// import useAnimateSections from "@/hooks/ScrollAnimate";
import {CorporateBannerProps} from "@/type/corporateinterface";
import CorporateForms from "./corporate-forms";
// import StudentSupportFormOffcavas from "@/components/lead-gen/form-stu/dent-offcanvas";
// import CorporateForms from "./corporate-forms";

const CorporateBanner: React.FC<CorporateBannerProps> = ({
  videoicon,
  heading,
  subheading,
  videoimage,
  videolink,
  ctatext,
  ctalink,
  partnerheading,
  partners_logs,
  corporate_form,
}) => {
  //videoimage,
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // const animations = [
  //     {
  //       selector: ".corporate-banner-element",
  //       yOffset: 100,
  //       duration: 1.5,
  //       delay: 0.5,
  //     },
  //   ];

  // useAnimateSections(animations);

  return (
    <section
      className={`${styles.corporate_banner}  position-relative secPad mt-md-4`}>
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <div className="corporate-banner-element">
          <Row className="justify-content-lg-between">
            <Col lg={5} className="ps-md-5">
              <h4>
                <span dangerouslySetInnerHTML={{__html: ` ${heading}`}}></span>
                <Button
                  variant="white"
                  onClick={handleShow}
                  className="p-0 border-0 pointer">
                  <Figure
                    className={`${styles.bannerBgIcon} position-relative`}>
                    <Image
                      className="ms-md-4 ms-3 ps-lg-2 mt-md-0 mt-2"
                      width={215}
                      height={64}
                      src={videoimage}
                      alt={"Jaro Education"}
                    />
                    <Image
                      className={styles.bannerPlayIcon}
                      width={215}
                      height={64}
                      src={videoicon}
                      alt={"Jaro Education"}
                    />
                  </Figure>
                </Button>

                <Modal
                  className="video_modal"
                  show={show}
                  onHide={handleClose}
                  centered
                  backdropClassName="connect-backdrop">
                  <Modal.Header closeButton></Modal.Header>
                  <Modal.Body className="p-0 border-none">
                    <BannerVideo videourl={videolink} />
                  </Modal.Body>
                  <Modal.Footer className="border-none"></Modal.Footer>
                </Modal>
              </h4>
              <p>{subheading}</p>
              <Link href={ctalink} className={`${styles.explore_university}`}>
                <span>
                  {ctatext}
                  <Image
                    className="ms-3"
                    src={ExploreUniversityArrow}
                    alt="Jaro Education"
                  />
                </span>
              </Link>
              <h6>{partnerheading}</h6>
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
                    slidesPerView: 5,
                    spaceBetween: 30,
                  },
                }}>
                {partners_logs.map((bannerLogo, index) => (
                  <SwiperSlide key={index}>
                    <Image
                      width={75}
                      height={40}
                      src={bannerLogo.partners_images_logos}
                      alt="Jaro Education"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Col>
            <Col lg={6} className={`${styles.zero_pad}`}>
              <CorporateForms corporate_formData={corporate_form} />
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default CorporateBanner;
