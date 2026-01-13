import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
// import partnersLogo from "../../../../public/svgs/partnerslogo.svg";
// import { logos_list } from "@/type/interface";
interface LogosProps {
  Logos: arrLogo[];
}
interface arrLogo {
  url: string;
  sizes: {
    height: number;
    width: number;
  };
}
const PartnersSwiper: React.FC<LogosProps> = ({ Logos }) => {
  // console.log(Logos, "partnersLogos");
  return (
    <div className="partners-swiper">
      <Swiper
        allowTouchMove={false}
        speed={5000}
        loop={true}
        autoplay={{
          delay: 0,
          reverseDirection: false,
        }}
        breakpoints={{
          360: {
            slidesPerView: 3,
            spaceBetween: 10,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 7,
            spaceBetween: 10,
          },
        }}
        modules={[Autoplay]}
      >
        {Logos?.map((logo, index) => (
          <SwiperSlide key={index}>
            <Image
              src={logo?.url}
              height={50}
              // height={logo?.sizes.height}
              width={100}
              // width={logo?.sizes.width}
              alt="logo"
              className="img-fluid"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PartnersSwiper;
