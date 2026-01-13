import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import { Autoplay } from "swiper/modules";
import styles from "./globalvision.module.scss"; 
import Image from "next/image";

interface JaroTags{
  tags:TagsData[]
}
interface TagsData{
  tag:string;
}

const GlobalVision :React.FC<JaroTags> = ({tags}) => {
  // console.log(tags,"Tags")

  return (
    <div className={`${styles.marqueeWrapper} py-2 py-md-3`}>
      <Swiper
        modules={[Autoplay]}
        // slidesPerView={3.4}
        loop={true}
        speed={6000}
        freeMode={true}
        autoplay={{
          delay: 0,
        }}
        breakpoints={{
          320: { slidesPerView: 1.5 },
          480: { slidesPerView: 2.2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {
          tags.map((tagsItem, index)=>
            <SwiperSlide key={index} className={styles.marqueeSlide}>
              <div className={`${styles['jar-slide-item']} poppins-700`}>
                 {tagsItem.tag}
              </div>
                  <Image height={46} width={46} src="/svgs/star-icon-pri.svg" alt="star figure" />
            </SwiperSlide>
          )
       }
      </Swiper>
    </div>
  );
};

export default GlobalVision;
