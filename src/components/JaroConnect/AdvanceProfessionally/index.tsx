// AdvanceProfessionally.tsx
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/scrollbar";
import { Autoplay, Scrollbar } from "swiper/modules";
import { Container } from "react-bootstrap";
import { SliderData } from "@/type/jaro-connect";
import styles from "./advanceprofessionally.module.scss";

interface AdvanceProfessionallyProps {
  slider: SliderData; // Expecting entire 'slider' object
}

const AdvanceProfessionally: React.FC<AdvanceProfessionallyProps> = ({
  slider,
}) => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = slider.cards.length; //

  return (
    <div className="py-5">
      <Container>
        <Swiper
          modules={[Scrollbar, Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          loop={false}
          scrollbar={{ draggable: true }}
          className={styles["jaro-scrollslider"]}
          onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex + 1)} // Update slide index
          onInit={(swiper) => setCurrentSlide(swiper.realIndex + 1)}
          speed={800}
          freeMode={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
        >
          {slider.cards.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className={`${styles["jaro-slider-cnt"]}`}>
                <h3
                  className={`${styles["jaro-slider-cnt__heading"]} raleway-ff`}
                >
                  {slide.heading}
                </h3>
                <p
                  className={`fs-24 ${styles["jaro-slider-cnt__des"]} mt-2 mt-md-0`}
                >
                  {slide.shortdescription}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="ps-md-5 ms-2">
          <span className="fw-bold">{currentSlide}</span> of {totalSlides}
        </div>
      </Container>
    </div>
  );
};

export default AdvanceProfessionally;
