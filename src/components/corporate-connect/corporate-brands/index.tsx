import React from "react";
import {Container} from "react-bootstrap";
import {Swiper, SwiperSlide} from "swiper/react";
import {EffectFade, Navigation, Autoplay} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import Link from "next/link";
import Image from "next/image";
import styles from "./brands.module.scss";
import Arrow from "../../../../public/svgs/trending-arrow.svg";
import LeftArrow from "../../../../public/svgs/trending-arrow-left.svg";
import {BrandsArticleProps} from "@/type/corporateinterface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const Brands: React.FC<BrandsArticleProps> = ({articles}) => {
  console.log(articles, "articles");
  //gsap text loading animation script
  const animations = [
    {
      selector: ".brands-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.corporate_brands} brands-element secPad`}>
      <Container className="tertiary_container">
        <Swiper
          loop={false}
          modules={[Autoplay, EffectFade, Navigation]}
          effect="fade"
          fadeEffect={{crossFade: true}}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: ".brands-prev-arrow",
            nextEl: ".brands-next-arrow",
          }}
          className="mySwiper"
          breakpoints={{
            250: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 24,
            },
          }}>
          {articles.map((articleData, index) => (
            <SwiperSlide key={index}>
              <div className={`${styles.brands_content}`}>
                <h4
                  dangerouslySetInnerHTML={{
                    __html: `${articleData.desc}`,
                  }}></h4>
                <Link href={articleData.ctaurl} className="btnView">
                  {articleData.ctatext}
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div
          className={`${styles.brands_arrows} d-flex justify-content-center mt-md-5 pt-md-0 mt-4 pt-2`}>
          <div className={`${styles.swiper_prev_arrow} brands-prev-arrow me-4`}>
            <Image src={LeftArrow} alt="Jaro Education" />
          </div>
          <div className={`${styles.swiper_next_arrow} brands-next-arrow`}>
            <Image src={Arrow} alt="Jaro Education" />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Brands;
