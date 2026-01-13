import React, {useState} from "react";
import {Container} from "react-bootstrap";
import Image from "next/image";
import {Swiper, SwiperSlide} from "swiper/react";
import {Mousewheel} from "swiper/modules";
import styles from "./whyjaro.module.scss";
import "swiper/css";
import "swiper/css/mousewheel";
import {WhyJaroProps} from "@/type/courseDetails";

const WhyJaro: React.FC<WhyJaroProps> = ({heading, logo}) => {
  const [progress, setProgress] = useState(0);

  return (
    <Container>
      {/* Heading */}
      <div
        className={`jar-bg-primary jar-radius-32 py-md-5 ${styles["jar-slider-wrapper"]}`}>
        <h2
          className={`raleway-ff text-center jar-clr-yaellow ft_64 ${styles["jar-whyjar-heading"]}`}>
          {heading}
        </h2>

        {/* Swiper Section */}
        <div className="h-screen mt-4 mt-md-5 position-relative">
          <Swiper
            direction="vertical"
            mousewheel={{
              releaseOnEdges: true,
            }}
            slidesPerView={1}
            spaceBetween={30}
            loop={false}
            speed={800}
            modules={[Mousewheel]}
            className="h-full jar-slider-vr position-relative ms-2 ms-md-5"
            onSlideChange={(swiper) =>
              setProgress((swiper.activeIndex / (logo.length - 1)) * 100)
            }>
            {logo.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="d-md-flex gap-5 align-items-center">
                  {/* Left Side - Image */}
                  <div>
                    <Image
                      src={slide.image}
                      height={480}
                      width={450}
                      alt={`Jaro Education ${index + 1}`}
                      className={`object-cover ${styles["jar-award-fig"]}`}
                    />
                  </div>

                  {/* Right Side - Content */}
                  <div>
                    <h3
                      className={`raleway-ff mb-2 mb-md-4 ft_36  ${styles["jar-sliderheading"]}`}>
                      {slide.heading}
                    </h3>
                    <div
                      className="jar-blocklist jar-blocklist--tick"
                      dangerouslySetInnerHTML={{__html: slide.content}}></div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Vertical Progress Bar */}
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{height: `${progress}%`}}></div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default WhyJaro;
