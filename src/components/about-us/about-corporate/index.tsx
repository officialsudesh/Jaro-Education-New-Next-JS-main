import React from "react";
import Image from "next/image";
import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { CorporatePartnersProps } from "@/type/aboutusinterface";
import useAnimateSections from "@/hooks/ScrollAnimate";
import styles from "./corporatePartners.module.scss";

const AboutCorporatePartners: React.FC<CorporatePartnersProps> = ({
  heading,
  partners,
}) => {
  const animations = [
    {
      selector: ".partners-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.corporatePartnersLogos} secPad`}>
      <Container className="primary-container">
        <div className="partners-gsap-element">
          <h4
            className="text-center"
            dangerouslySetInnerHTML={{ __html: `${heading}` }}
          ></h4>
          <Swiper
            allowTouchMove={false}
            speed={6000}
            loop={true}
            autoplay={{
              delay: 0,
              reverseDirection: false,
            }}
            modules={[Autoplay]}
            className="mySwiper aboutus_partners__swiper"
            breakpoints={{
              360: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 8,
                spaceBetween: 10,
              },
            }}
          >
            {partners.map((partnersLogo, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={partnersLogo.logs}
                  height={40}
                  width={80}
                  alt="logo"
                  className="img-fluid"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default AboutCorporatePartners;
