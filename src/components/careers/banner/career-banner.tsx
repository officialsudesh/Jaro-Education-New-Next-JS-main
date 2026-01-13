// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import styles from "./bannercopy.module.scss";
// import Image from "next/image";
// import { BannerProps } from "@/type/career";
// import Link from "next/link";

// const CareersBanner: React.FC<BannerProps> = ({
//   heading,
//   cta_link_text,
//   cta_url,
//   top_left_img,
//   top_right_img,
//   mid_video_img,
//   mid_video_link,
//   botm_img_one,
//   botm_img_two,
// }) => {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const scrollSectionRef = useRef<HTMLDivElement>(null);
//   const expandingBoxRef = useRef<HTMLDivElement>(null);
//   const leftFigRef = useRef<HTMLDivElement>(null);
//   const contentRef = useRef<HTMLDivElement>(null);
//   const rightFigRef = useRef<HTMLDivElement>(null);
//   // const sectionOneRef = useRef<HTMLDivElement>(null);
//   const bottomFigRef = useRef<HTMLDivElement>(null);
//   // Play button animation
//   const [position, setPosition] = useState({ x: "50%", y: "50%" });
//   const [isVisible, setIsVisible] = useState(false);
//   const [isDesktop, setIsDesktop] = useState(false);

//   // Detect screen size
//   useEffect(() => {
//     const checkScreenSize = () => setIsDesktop(window.innerWidth > 1024);
//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);
//     return () => window.removeEventListener("resize", checkScreenSize);
//   }, []);

//   // Handle play button hover effects
//   const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
//     const { left, top } = event.currentTarget.getBoundingClientRect();
//     setPosition({
//       x: `${event.clientX - left}px`,
//       y: `${event.clientY - top}px`,
//     });
//     setIsVisible(true);
//   };

//   const handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
//     const { width, height } = event.currentTarget.getBoundingClientRect();
//     setPosition({ x: `${width / 2}px`, y: `${height / 2}px` }); // Center when leaving
//     setIsVisible(true); // Keep visible
//   };

//   // GSAP Animations
//   useEffect(() => {
//     if (!isDesktop) return;
//     gsap.registerPlugin(ScrollTrigger);

//     const sections = scrollSectionRef.current
//       ? gsap.utils.toArray(`.${styles.section}`)
//       : [];

//     if (!sections.length) return;
//     const scrollTween = gsap.to(scrollSectionRef.current, {
//       // x: `-${(sections.length - 1) * sectionWidth}px`,
//       ease: "power1.inOut",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top top",
//         // end: `+=${(sections.length - 1) * sectionWidth}`,
//         end: `right right`,
//         pin: true,
//         scrub: 2,
//         onLeave: () => containerRef.current?.classList.add(styles.scrollEnd),
//         onEnterBack: () =>
//           containerRef.current?.classList.remove(styles.scrollEnd),
//       },
//     });

//     gsap.fromTo(
//       leftFigRef.current,
//       { x: -80, y: 0, opacity: 0 },
//       { x: 0, y: -50, opacity: 1, duration: 1, ease: "power2.out", delay: 0.3 }
//     );
//     // Left and Right Figure Animations (On Page Load)
//     gsap.fromTo(
//       bottomFigRef.current,
//       { x: -80, y: 0, opacity: 0 },
//       { x: 0, y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.3 }
//     );

//     gsap.fromTo(
//       gsap.utils.toArray(contentRef.current?.children),
//       { opacity: 0, y: 20 },
//       {
//         y: 0,
//         duration: 0.6,
//         opacity: 1,
//         ease: "power2.out",
//         delay: 0.6,
//         stagger: 0.3,
//       }
//     );

//     gsap.fromTo(
//       rightFigRef.current,
//       { x: 0, y: -50, opacity: 0 },
//       { x: -30, y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.5 }
//     );

//     return () => {
//       scrollTween.kill();
//       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//     };
//   }, [isDesktop]);

//   return (
//     <div className={styles.careersBanner} ref={containerRef}>
//       <div className={styles.leftcontainer}>container 11</div>
//       <div className={styles.rightcontainer}>container 22</div>
//     </div>
//   );
// };

// export default CareersBanner;
