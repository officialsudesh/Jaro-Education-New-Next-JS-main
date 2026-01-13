import React from "react";
import {Card, Col, Container, Row} from "react-bootstrap";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Navigation} from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import styles from "./offerings.module.scss";
// import StudiesIcon from '../../../../public/svgs/case-studies.svg';
import RightArrow from "../../../../public/svgs/offer-right-arrow.svg";
import LeftArrow from "../../../../public/svgs/offer-left-arrow.svg";
import {OfferingsProps} from "@/type/corporateinterface";
import useAnimateSections from "@/hooks/ScrollAnimate";

const Offerings = ({heading, subheading, offering_cards}: OfferingsProps) => {
  //gsap text loading animation script
  const animations = [
    {
      selector: ".offering-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.our_offerings} offering-element secPad`}>
      <Container>
        <div className={`${styles.offerings_bg}`}>
          <Row>
            <Col lg={3}>
              <h4 dangerouslySetInnerHTML={{__html: `${heading}`}}></h4>
              <p className={`${styles.needs_para}`}>{subheading}</p>
            </Col>
            <Col lg={8} className="offset-md-1">
              <div className="d-md-block d-none">
                <div
                  className={`${styles.offerings_arrows} d-flex justify-content-end mb-md-5 me-md-5 pt-2`}>
                  <div
                    className={`${styles.swiper_prev_arrow} offerings-prev-arrow me-4 pe-md-2`}>
                    <Image src={LeftArrow} alt="Jaro Education" />
                  </div>
                  <div
                    className={`${styles.swiper_next_arrow} offerings-next-arrow`}>
                    <Image src={RightArrow} alt="Jaro Education" />
                  </div>
                </div>
              </div>
              <Swiper
                loop={true}
                spaceBetween={24}
                // slidesPerView={1.3}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                navigation={{
                  prevEl: ".offerings-prev-arrow",
                  nextEl: ".offerings-next-arrow",
                }}
                modules={[Autoplay, Navigation]}
                className="mySwiper offering_swiper"
                breakpoints={{
                  250: {
                    slidesPerView: 1.3,
                  },
                  768: {
                    slidesPerView: 3.4,
                  },
                }}>
                {offering_cards.map((offersData, index) => (
                  <>
                    <SwiperSlide key={index}>
                      <Card className={`${styles.offering_card}`}>
                        <figure>
                          <Image
                            width={30}
                            height={28}
                            src={offersData.cards_icons}
                            alt="case studies Jaro Education"
                          />
                        </figure>
                        <p>{offersData.cards_titles}</p>
                      </Card>
                    </SwiperSlide>
                  </>
                ))}
              </Swiper>

              <div className="d-md-none">
                <div
                  className={`${styles.offerings_arrows} d-flex justify-content-center mt-4 pt-2`}>
                  <div
                    className={`${styles.swiper_prev_arrow} offerings-prev-arrow me-4 pe-md-2`}>
                    <Image src={LeftArrow} alt="Jaro Education" />
                  </div>
                  <div
                    className={`${styles.swiper_next_arrow} offerings-next-arrow`}>
                    <Image src={RightArrow} alt="Jaro Education" />
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Offerings;
