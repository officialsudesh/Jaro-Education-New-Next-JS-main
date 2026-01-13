import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FreeMode, Thumbs, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";
// import "swiper/css/autoplay";
import "swiper/css/effect-fade";
import Link from "next/link";
import Image from "next/image";
import styles from "../latest-news/latestnews.module.scss";

interface news_contents {
  newsData: newsData[];
}
interface newsData {
  content: string;
  post_title: string;
  featured_image: string;
  author_name: string;
  display_date: string;
  read_article: string;
}

const LatestNewsSwiper: React.FC<news_contents> = ({ newsData }) => {
  const [thumbSwiper, setThumbSwiper] = useState<SwiperType | null>(null);

  return (
    <Row>
      <Col lg={7}>
        <Swiper
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          speed={2500}
          effect="fade"
          modules={[FreeMode, Thumbs, EffectFade]}
          thumbs={{ swiper: thumbSwiper }}
          mousewheel={true}
          // autoplay={{
          //   delay: 2500,
          //   disableOnInteraction: false,
          // }}
          className="mainSwiper"
        >
          {newsData.map((itm, ind) => (
            <SwiperSlide key={`main-${ind}`} className="bg-white">
              <div className={`${styles.news_card}`}>
                <Image
                  className="img-fluid w-100"
                  width={708}
                  height={268}
                  src={itm.featured_image}
                  alt="news"
                />
                <ul className="d-flex">
                  <li
                    dangerouslySetInnerHTML={{ __html: itm.author_name }}
                  ></li>
                  <li>{itm.display_date}</li>
                </ul>
                <h5 dangerouslySetInnerHTML={{ __html: itm.post_title }}></h5>
                <div
                  className="fs-14"
                  dangerouslySetInnerHTML={{ __html: itm.content }}
                ></div>
                {itm.read_article && (
                  <Link href={`${itm.read_article}`}>Read Full Article</Link>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Col>

      <Col lg={5}>
        <Swiper
          onSwiper={setThumbSwiper}
          direction="vertical"
          slidesPerView={4}
          speed={2500}
          loop={true}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Thumbs, ]}
          // autoplay={{
          //   delay: 2500,
          //   disableOnInteraction: false,
          // }}
          className="thumbnailSwiper"
        >
          {newsData.map((itm, ind) => (
            <SwiperSlide
              key={`thumb-${ind}`}
              onClick={() => thumbSwiper?.slideToLoop(ind)} // This will move the slide into active position
              style={{ cursor: "pointer" }}
            >
              <div className="thumbnail_card">
                <ul>
                  <li
                    dangerouslySetInnerHTML={{ __html: itm.author_name }}
                  ></li>
                  <li>{itm.display_date}</li>
                </ul>
                <h6>{itm.post_title}</h6>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Col>
    </Row>
  );
};

export default LatestNewsSwiper;
