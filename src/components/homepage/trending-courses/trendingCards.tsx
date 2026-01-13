// import React, { useRef, useEffect } from "react";
// import { Card } from "react-bootstrap";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import type { Swiper as SwiperType } from "swiper";
// import Image from "next/image";
// import Link from "next/link";
// import TrendCardImage from "../../../../public/images/trend-card.png";
// import Duration from "../../../../public/svgs/duration.svg";
// import Date from "../../../../public/svgs/application-date.svg";
// import Arrow from "../../../../public/svgs/trending-arrow.svg";
// import Saved from "../../../../public/svgs/saved.svg";

// import styles from "../trending-courses/trendingcourses.module.scss";
// import "swiper/css/pagination";
// // import "swiper/css/navigation";

// const TrendingCards = () => {
//   const prevRef = useRef<HTMLDivElement | null>(null);
//   const nextRef = useRef<HTMLDivElement | null>(null);
//   const swiperInstance = useRef<SwiperType | null>(null);

//   useEffect(() => {
//     if (swiperInstance.current && prevRef.current && nextRef.current) {
//       // swiperInstance.current.params.navigation!.prevEl = prevRef.current;
//       // swiperInstance.current.params.navigation!.nextEl = nextRef.current;

//       swiperInstance.current.navigation.init();
//       swiperInstance.current.navigation.update();
//     }
//   }, []);

//   return (
//     <div className="trending_container">
//       <Swiper
//         slidesPerView={1.3}
//         spaceBetween={16}
//         centeredSlides={true}
//         loop={true}
//         speed={1000}
//         effect="slide"
//         navigation={{
//           prevEl: ".swiper-prev-arrow",
//           nextEl: ".swiper-next-arrow",
//         }}
//         modules={[Navigation]}
//         onSwiper={() => (swiper: null) => {
//           return (swiperInstance.current = swiper);
//         }}
//         className="mySwiper trendingSwiper"
//         breakpoints={{
//           250: {
//             slidesPerView: 1,
//             spaceBetween: 16,
//           },
//           360: {
//             slidesPerView: 1.3,
//             spaceBetween: 16,
//           },
//           1024: {
//             slidesPerView: 2.5,
//             spaceBetween: 15,
//           },
//           1200: {
//             slidesPerView: 2.5,
//             spaceBetween: 20,
//           },
//         }}
//       >
//         <SwiperSlide>
//           <Card className={`${styles.degree_card}`}>
//             <Image
//               className="w-100"
//               src={TrendCardImage}
//               alt="Online MBA Degree Programme"
//             />
//             <span className={`${styles.admissions}`}>
//               Admissions Closing Soon
//             </span>
//             <Image
//              className={`${styles.saved_icon} `}
//               src={Saved}
//               alt="Online MBA Degree Programme"
//             />
//             <Card.Body className={`${styles.degree_programme}`}>
//               <h5>Online MBA Degree Programme</h5>
//               <p>Symbiosis School for Online and Digital Learning (SSODL)</p>
//               <ul>
//                 <li className="d-flex align-items-center">
//                   <figure className="me-2">
//                     <Image src={Duration} alt="Duration Icon" />
//                   </figure>
//                   <span>Duration: 2 Years</span>
//                 </li>
//                 <li className="d-flex align-items-center">
//                   <figure className="me-2">
//                     <Image src={Date} alt="Aplication Date Icon" />
//                   </figure>
//                   <span>
//                     Application Date: 1st October 2024 - 31st January 2025
//                   </span>
//                 </li>
//               </ul>
//               <Link href="/view-course">View Course</Link>
//             </Card.Body>
//           </Card>
//         </SwiperSlide>
//         <SwiperSlide>
//           <Card className={`${styles.degree_card}`}>
//             <Image
//               className="w-100"
//               src={TrendCardImage}
//               alt="Online MBA Degree Programme"
//             />
//             <span className={`${styles.admissions}`}>
//               Admissions Closing Soon
//             </span>
//             <Image
//              className={`${styles.saved_icon} `}
//               src={Saved}
//               alt="Online MBA Degree Programme"
//             />
//             <Card.Body className={`${styles.degree_programme}`}>
//               <h5>Online MBA Degree Programme</h5>
//               <p>Symbiosis School for Online and Digital Learning (SSODL)</p>
//               <ul>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Duration} alt="Duration Icon" />
//                   </figure>
//                   <span>Duration: 2 Years</span>
//                 </li>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Date} alt="Aplication Date Icon" />
//                   </figure>
//                   <span>
//                     Application Date: 1st October 2024 - 31st January 2025
//                   </span>
//                 </li>
//               </ul>
//               <Link href="/view-course">View Course</Link>
//             </Card.Body>
//           </Card>
//         </SwiperSlide>
//         <SwiperSlide>
//           <Card className={`${styles.degree_card}`}>
//             <Image
//               className="w-100"
//               src={TrendCardImage}
//               alt="Online MBA Degree Programme"
//             />
//             <span className={`${styles.admissions}`}>
//               Admissions Closing Soon
//             </span>
//             <Image
//              className={`${styles.saved_icon} `}
//               src={Saved}
//               alt="Online MBA Degree Programme"
//             />
//             <Card.Body className={`${styles.degree_programme}`}>
//               <h5>Online MBA Degree Programme</h5>
//               <p>Symbiosis School for Online and Digital Learning (SSODL)</p>
//               <ul>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Duration} alt="Duration Icon" />
//                   </figure>
//                   <span>Duration: 2 Years</span>
//                 </li>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Date} alt="Aplication Date Icon" />
//                   </figure>
//                   <span>
//                     Application Date: 1st October 2024 - 31st January 2025
//                   </span>
//                 </li>
//               </ul>
//               <Link href="/view-course">View Course</Link>
//             </Card.Body>
//           </Card>
//         </SwiperSlide>
//         <SwiperSlide>
//           <Card className={`${styles.degree_card}`}>
//             <Image
//               className="w-100"
//               src={TrendCardImage}
//               alt="Online MBA Degree Programme"
//             />
//             <span className={`${styles.admissions}`}>
//               Admissions Closing Soon
//             </span>
//             <Image
//              className={`${styles.saved_icon} `}
//               src={Saved}
//               alt="Online MBA Degree Programme"
//             />
//             <Card.Body className={`${styles.degree_programme}`}>
//               <h5>Online MBA Degree Programme</h5>
//               <p>Symbiosis School for Online and Digital Learning (SSODL)</p>
//               <ul>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Duration} alt="Duration Icon" />
//                   </figure>
//                   <span>Duration: 2 Years</span>
//                 </li>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Date} alt="Aplication Date Icon" />
//                   </figure>
//                   <span>
//                     Application Date: 1st October 2024 - 31st January 2025
//                   </span>
//                 </li>
//               </ul>
//               <Link href="/view-course">View Course</Link>
//             </Card.Body>
//           </Card>
//         </SwiperSlide>
//         <SwiperSlide>
//           <Card className={`${styles.degree_card}`}>
//             <Image
//               className="w-100"
//               src={TrendCardImage}
//               alt="Online MBA Degree Programme"
//             />
//             <span className={`${styles.admissions}`}>
//               Admissions Closing Soon
//             </span>
//             <Image
//              className={`${styles.saved_icon} `}
//               src={Saved}
//               alt="Online MBA Degree Programme"
//             />
//             <Card.Body className={`${styles.degree_programme}`}>
//               <h5>Online MBA Degree Programme</h5>
//               <p>Symbiosis School for Online and Digital Learning (SSODL)</p>
//               <ul>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Duration} alt="Duration Icon" />
//                   </figure>
//                   <span>Duration: 2 Years</span>
//                 </li>
//                 <li className="d-flex">
//                   <figure className="me-2">
//                     <Image src={Date} alt="Aplication Date Icon" />
//                   </figure>
//                   <span>
//                     Application Date: 1st October 2024 - 31st January 2025
//                   </span>
//                 </li>
//               </ul>
//               <Link href="/view-course">View Course</Link>
//             </Card.Body>
//           </Card>
//         </SwiperSlide>
//       </Swiper>
//       <div className="swiper-arrows d-flex justify-content-center mt-md-5 pt-nd-3 mt-4 pt-2">
//         <div ref={prevRef} className="custom-arrow swiper-prev-arrow me-4 pe-2">
//           <Image src={Arrow} alt="Arrow" />
//         </div>
//         <div ref={nextRef} className="custom-arrow swiper-next-arrow">
//           <Image src={Arrow} alt="Arrow" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TrendingCards;
import React from 'react'

const trendingCards = () => {
  return (
    <div>trendingCards
      
    </div>
  )
}

export default trendingCards
