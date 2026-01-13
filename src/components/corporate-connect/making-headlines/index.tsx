import React from "react";
import {Card, Container} from "react-bootstrap";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import "swiper/css";
import Link from "next/link";
import Image from "next/image";
// import EduGraph from "../../../../public/svgs/edugraph.svg";
import styles from "./headlines.module.scss";
import Arrow from "../../../../public/svgs/trending-arrow.svg";
import {MakingHeadlinesProps} from "@/type/corporateinterface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const MakingHeadlines = ({
  heading,
  jaro_educations_cards,
}: MakingHeadlinesProps) => {
  // console.log(heading,jaro_educations_cards,"cosoloe")
  //gsap text loading animation script
  const animations = [
    {
      selector: ".making-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);
  //gsap text loading animation script

  return (
    <section className={`${styles.making_headlines} position-relative  secPad`}>
      <div className="rightgradient"></div>
      <Container>
        <div className="making-element">
          <h5
            className="ft_64 text-md-center raleway-ff position-relative pb-md-5 pb-3"
            dangerouslySetInnerHTML={{__html: `${heading}`}}></h5>
          <Swiper
            loop={true}
            modules={[Autoplay, Navigation]}
            speed={1000}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: ".make-prev-arrow",
              nextEl: ".make-next-arrow",
            }}
            className="mySwiper mt-md-5 py-4 mt-3 pe-md-3"
            breakpoints={{
              250: {
                slidesPerView: 1.2,
                spaceBetween: 16,
                centeredSlides: true,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}>
            {jaro_educations_cards.map((makingitems, index) => (
              <>
                <SwiperSlide key={index}>
                  <Link href={makingitems.cards_links} target="_blank">
                    <Card className={`${styles.edugraph_card}`}>
                      <Image
                        width={140}
                        height={35}
                        src={makingitems.cards_logs}
                        alt="Jaro Education"
                      />
                      <p>{makingitems.cards_desc}</p>
                      <span>{makingitems.cards_date}</span>
                    </Card>
                  </Link>
                </SwiperSlide>
              </>
            ))}
          </Swiper>
          <div
            className={`${styles.making_arrows} d-flex justify-content-center mt-md-5 pt-nd-3 mt-4 pt-2`}>
            <div className={`${styles.swiper_prev_arrow} make-prev-arrow`}>
              <Image src={Arrow} alt="Jaro Education" />
            </div>
            <div className={`${styles.swiper_next_arrow} make-next-arrow`}>
              <Image src={Arrow} alt="Jaro Education" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default MakingHeadlines;
