import React from "react";
import Image from "next/image";
import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Arrow from "../../../../public/svgs/trending-arrow.svg";
import LeftArrow from "../../../../public/svgs/trending-arrow-left.svg";
import { LearnIndustryProps } from "@/type/bootcamp";
import styles from "./learnIndustry.module.scss";
import useAnimateSections from "@/hooks/ScrollAnimate";

const BootcampLearnIndustry: React.FC<LearnIndustryProps> = ({
  heading,
  cards,
}) => {
  const animations = [
    {
      selector: ".industry-gsap-element",
      yOffset: 100,
      duration: 3,
      delay: 1,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.learnIndustryBootcamp} secPad`}>
      <Container>
        <div className="industry-gsap-element">
          <h4 className="text-center">{heading}</h4>
          <Swiper
            spaceBetween={16}
            speed={500}
            navigation={{
              prevEl: ".learn-prev-arrow",
              nextEl: ".learn-next-arrow",
            }}
            modules={[Navigation]}
            className="mySwiper LearnIndusrtySlider py-3 px-2"
            breakpoints={{
              220: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 3,
              },
              1200: {
                slidesPerView: 4,
              },
            }}
          >
            {cards.map((industryItem, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`${styles.industryCard} industryCard text-center`}
                >
                  <figure>
                    <Image
                      className={`${styles.IndustryIcons}`}
                      width={220}
                      height={280}
                      src={industryItem.featured_image}
                      alt={industryItem.title}
                    />
                  </figure>
                  <div className={`${styles.industryCardContent}`}>
                    <h6>{industryItem.title}</h6>
                    <p>{industryItem.designation} </p>
                    <Image
                      width={120}
                      height={40}
                      src={industryItem.logo}
                      alt={industryItem.title}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            className={`${styles.industryArrows} d-flex justify-content-center mt-md-5 pt-nd-3 mt-4 pt-2`}
          >
            <div
              className={`${styles.swiper_prev_arrow} learn-prev-arrow me-3`}
            >
              <Image src={LeftArrow} alt="Previous Arrow" />
            </div>
            <div
              className={`${styles.swiper_next_arrow} learn-next-arrow ms-3`}
            >
              <Image src={Arrow} alt="Next Arrow" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BootcampLearnIndustry;
