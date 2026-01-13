import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, Autoplay} from "swiper/modules";
import Link from "next/link";
import "swiper/css";
import {Row, Col} from "react-bootstrap";
import Image from "next/image";
import styles from "../awards-recognitions/awards.module.scss";
import RightArrow from "../../../../public/svgs/awards-right-arrow.svg";
import LeftArrow from "../../../../public/svgs/awards-left-arrow.svg";

interface awards_content {
  awardsData: cardsarr[];
}

interface cardsarr {
  post_title: string;
  featured_image: string;
  content: string;
  awards_redirect: string;
}

const AwardsSwiper: React.FC<awards_content> = ({awardsData}) => {
  // console.log(awardsData, "hello");
  return (
    <>
      <Swiper
        // slidesPerView={1.5}
        centeredSlides={true}
        // spaceBetween={20}
        loop={true}
        speed={1000}
        // autoHeight={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        modules={[Autoplay, Navigation]}
        className="mySwiper awards_swiper"
        breakpoints={{
          250: {
            slidesPerView: 1,
            spaceBetween: 24,
          },
          360: {
            slidesPerView: 1.2,
            spaceBetween: 22,
          },
          768: {
            slidesPerView: 1.5,
            spaceBetween: 15,
          },
          1200: {
            slidesPerView: 1.5,
            spaceBetween: 20,
          },
        }}>
        {awardsData.map((awardsitems, index) => (
          <>
            <SwiperSlide key={index}>
              <Row>
                <Col lg={6}>
                  {/* <Link href={`${awardsitems.awards_redirect}`}> */}
                  <div className={`${styles.awards_card}`}>
                    <h5
                      className="ft_36"
                      dangerouslySetInnerHTML={{
                        __html: `${awardsitems.post_title}`,
                      }}></h5>
                    <div
                      className="fs-14 text-white"
                      dangerouslySetInnerHTML={{
                        __html: `${awardsitems.content}`,
                      }}>
                      {/* {awardsitems.content} */}
                    </div>
                  </div>
                  {/* </Link> */}
                </Col>
                <Col lg={6}>
                  <figure>
                    <Image
                      width={250}
                      height={250}
                      src={awardsitems.featured_image}
                      alt="awards"
                    />
                  </figure>
                </Col>
              </Row>
            </SwiperSlide>
          </>
        ))}
      </Swiper>
      <div className={`${styles.awards_response_arrows}`}>
        <div className="custom-arrow custom-prev">
          <Image src={LeftArrow} alt="Arrow" height={60} width={60} />
        </div>
        <div className="custom-arrow custom-next">
          <Image src={RightArrow} alt="Arrow" height={60} width={60} />
        </div>
      </div>
    </>
  );
};

export default AwardsSwiper;
