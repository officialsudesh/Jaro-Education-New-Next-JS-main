import React from "react";
import {Col, Row} from "react-bootstrap";
import Image from "next/image";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay} from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import styles from "./value.module.scss";

interface swieperLogoProps {
  subheading: string;
  jaro_clients_logs: logo[];
}

interface logo {
  jaro_clits_logs: string;
}

const ValueSwiper: React.FC<swieperLogoProps> = ({
  subheading,
  jaro_clients_logs,
}) => {
  // console.log(logos,subheading)
  return (
    <div className={`${styles.value_swiper}`}>
      <Row>
        <Col lg={2}>
          <h6>{subheading}</h6>
        </Col>
        <Col lg={10} className="offset-md-">
          <Swiper
            slidesPerView="auto"
            loop={true}
            modules={[Autoplay]}
            speed={5000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            className="mySwiper comapany_swipers"
            breakpoints={{
              250: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 5,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 8,
                spaceBetween: 20,
              },
            }}>
            {jaro_clients_logs.map((logoData, index) => (
              <SwiperSlide key={index}>
                <Image
                  width={80}
                  height={40}
                  src={logoData.jaro_clits_logs}
                  alt="Jaro Education"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Col>
      </Row>
    </div>
  );
};

export default ValueSwiper;
