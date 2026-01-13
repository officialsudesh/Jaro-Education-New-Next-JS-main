import React, {useEffect, useRef} from "react";
import {Card, Container} from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import {Navigation} from "swiper/modules";
import styles from "./notable.module.scss";
import Arrow from "../../../../public/svgs/trending-arrow.svg";
import LeftArrow from "../../../../public/svgs/trending-arrow-left.svg";
import {AluminusProps} from "@/type/universitydetails";

const NotableSwiper: React.FC<AluminusProps> = ({heading, cards}) => {
  const swiperContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper =
      swiperContainerRef.current?.querySelector(".swiper-wrapper");

    if (wrapper && typeof window !== "undefined") {
      if (window.innerWidth >= 768) {
        wrapper.classList.remove(
          "justify-content-center",
          "justify-content-start"
        );

        if (cards.length <= 2) {
          ``;
          wrapper.classList.add("justify-content-center");
        } else {
          wrapper.classList.add("justify-content-start");
        }
      } else {
        wrapper.classList.remove(
          "justify-content-center",
          "justify-content-start"
        );
      }
    }
  }, [cards.length]);

  return (
    <div
      className={`${styles.notable_alumnius} pb-5 pt-md-0`}
      ref={swiperContainerRef}>
      <Container className={`${styles.notable_container} tertiary-container`}>
        <h4 className="text-center">{heading}</h4>

        <Swiper
          loop={true}
          navigation={{
            prevEl: ".make-prev-arrow",
            nextEl: ".make-next-arrow",
          }}
          modules={[Navigation]}
          className="mySwiper aluminiSwiper"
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
          }}>
          {cards.map((alumni, index) => (
            <SwiperSlide key={index}>
              <Card className={`${styles.aluminus_card} border-0`}>
                <div className={`${styles.card_body}`}>
                  <div className={`${styles.flip_front_card}`}>
                    <Image
                      className={styles["jar-cardflip-fig"]}
                      src={alumni.image}
                      alt={alumni.name}
                      width={383}
                      height={200}
                    />
                    <div className={`${styles.card_body_content} border-0`}>
                      <h6>{alumni.name}</h6>
                      <p className={`${styles["jar-cardflip-desig"]} mt-2`}>
                        {alumni.designation}
                      </p>
                    </div>
                  </div>
                  <div className={`${styles.flip_back_card}`}>
                    <p>{alumni.description}</p>
                    <div
                      className={`d-flex justify-content-center mt-md-4 mb-md-0 mt-4 mb-0 ${styles["jar-social-group"]}`}>
                      {alumni.facebook && (
                        <Link href={alumni.facebook} target="_blank">
                          <Image
                            className="me-4"
                            src={"/svgs/facebook-icon.svg"}
                            alt={`${alumni.facebook}`}
                            width={24}
                            height={24}
                          />
                        </Link>
                      )}
                      {alumni.linkedin && (
                        <Link href={alumni.linkedin} target="_blank">
                          <Image
                            className="me-4"
                            src={"/svgs/linkedin-icon.svg"}
                            alt={alumni.linkedin}
                            width={24}
                            height={24}
                          />
                        </Link>
                      )}
                      {alumni.twitter && (
                        <Link href={alumni.twitter} target="_blank">
                          <Image
                            src={"/svgs/twitter-icon.svg"}
                            alt={alumni.twitter}
                            width={24}
                            height={24}
                          />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="d-md-block d-none">
          <div
            className={`${styles.making_arrows} d-flex justify-content-center mt-md-5 pt-nd-3 mt-4 pt-2`}>
            <div className={`${styles.swiper_prev_arrow} make-prev-arrow me-4`}>
              <Image src={LeftArrow} alt="Previous Arrow" />
            </div>
            <div className={`${styles.swiper_next_arrow} make-next-arrow`}>
              <Image src={Arrow} alt="Next Arrow" />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default NotableSwiper;
