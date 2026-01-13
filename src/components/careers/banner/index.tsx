"use client";

import React, {useEffect, useRef, useState} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import styles from "./banner.module.scss";
import Image from "next/image";
import {BannerProps} from "@/type/career";
import Link from "next/link";

const BannerScroll: React.FC<BannerProps> = ({
  heading,
  cta_link_text,
  cta_url,
  top_left_img,
  top_right_img,
  mid_video_img,
  mid_video_link,
  botm_img_one,
  botm_img_two,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const expandingBoxRef = useRef<HTMLDivElement>(null);
  const leftFigRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const rightFigRef = useRef<HTMLDivElement>(null);
  const sectionOneRef = useRef<HTMLDivElement>(null);
  const bottomFigRef = useRef<HTMLDivElement>(null);
  // Play button animation
  const [position, setPosition] = useState({x: "50%", y: "50%"});
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Detect screen size
  useEffect(() => {
    const checkScreenSize = () => setIsDesktop(window.innerWidth > 1024);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Handle play button hover effects
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const {left, top} = event.currentTarget.getBoundingClientRect();
    setPosition({
      x: `${event.clientX - left}px`,
      y: `${event.clientY - top}px`,
    });
    setIsVisible(true);
  };

  const handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    const {width, height} = event.currentTarget.getBoundingClientRect();
    setPosition({x: `${width / 2}px`, y: `${height / 2}px`}); // Center when leaving
    setIsVisible(true); // Keep visible
  };

  // GSAP Animations
  useEffect(() => {
    if (!isDesktop) return;
    gsap.registerPlugin(ScrollTrigger);

    const sections = scrollSectionRef.current
      ? gsap.utils.toArray(`.${styles.section}`)
      : [];

    if (!sections.length) return; // Avoid GSAP errors

    const sectionWidth = window.innerWidth * 0.8;

    // Smooth Horizontal Scrolling
    const scrollTween = gsap.to(scrollSectionRef.current, {
      x: `-${(sections.length - 1) * sectionWidth}px`,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: `+=${(sections.length - 1) * sectionWidth}`,
        pin: true,
        scrub: 0.5,
        onLeave: () => containerRef.current?.classList.add(styles.scrollEnd),
        onEnterBack: () =>
          containerRef.current?.classList.remove(styles.scrollEnd),
      },
    });

    // Gradual Box Expansion
    if (expandingBoxRef.current) {
      gsap.to(expandingBoxRef.current, {
        width: "90vw",
        height: "85%",
        bottom: "0%",
        // top: "1%",
        // top: "0px",
        ease: "none",
        scrollTrigger: {
          trigger: scrollSectionRef.current?.children[1], // Section 2
          start: "left",
          end: "right", //right+=200px
          scrub: 2,
        },
      });
    }

    // Fade out first section
    gsap.to(sectionOneRef.current, {
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: scrollSectionRef.current?.children[1], // When Section 2 is fully in
        start: "left -98%",
        end: "left -5%",
        scrub: 2,
      },
    });

    // Left and Right Figure Animations (On Page Load)
    gsap.fromTo(
      leftFigRef.current,
      {x: -80, y: 0, opacity: 0},
      {x: 0, y: -50, opacity: 1, duration: 1, ease: "power2.out", delay: 0.3}
    );
    // Left and Right Figure Animations (On Page Load)
    gsap.fromTo(
      bottomFigRef.current,
      {x: -80, y: 0, opacity: 0},
      {x: 0, y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.3}
    );

    gsap.fromTo(
      gsap.utils.toArray(contentRef.current?.children),
      {opacity: 0, y: 20},
      {
        y: 0,
        duration: 0.6,
        opacity: 1,
        ease: "power2.out",
        delay: 0.6,
        stagger: 0.3,
      }
    );

    gsap.fromTo(
      rightFigRef.current,
      {x: 0, y: -50, opacity: 0},
      {x: -30, y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.5}
    );

    return () => {
      scrollTween.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isDesktop]);

  return (
    <div className="container-fluid">
      <div className={styles["jar-bannerwrap"]}>
        <div
          ref={containerRef}
          className={`${styles.horizontalScrollContainer} pt-5 pt-md-0`}>
          <div
            ref={scrollSectionRef}
            className={styles.horizontalScrollWrapper}>
            {/* Section 1 */}
            <div ref={sectionOneRef} className={styles.section}>
              <div
                ref={contentRef}
                className={`text-center ${styles["jar-animatescroll-content"]}`}>
                <h1
                  className={`jar-clr-yellow raleway-ff ${styles["jar-animatescroll-heading"]}`}>
                  {heading}
                </h1>
                <Link
                  href={cta_url}
                  className="btnView jar-btn-lg mt-3 mt-md-4">
                  {cta_link_text}
                </Link>
              </div>

              {/* Hero Images */}
              <div
                className={`${styles["jar-hero-figcontainer"]} d-none d-md-block`}>
                <div ref={leftFigRef} className={styles["jar-hero__left-fig"]}>
                  <Image
                    height={180}
                    width={180}
                    src={top_left_img}
                    alt="Jaro Education"
                  />
                </div>
                <div
                  ref={rightFigRef}
                  className={styles["jar-hero__right-fig"]}>
                  <Image
                    height={215}
                    width={215}
                    src={top_right_img}
                    alt="Jaro Education"
                  />
                </div>
              </div>
              {/* bottom images */}
              <div ref={bottomFigRef} className={styles["bottom-images"]}>
                <ul>
                  <li>
                    <Image
                      height={215}
                      width={215}
                      src={`${botm_img_one}`}
                      alt="Jaro Education"
                    />
                  </li>
                  <li>
                    <Image
                      height={215}
                      width={450}
                      src={`${botm_img_two}`}
                      alt="Jaro Education"
                    />
                  </li>
                  {/* <li>
                    <Image
                      height={215}
                      width={215}
                      src={`${botm_img_one}`}
                      alt="Jaro Education"
                    />
                  </li> */}
                </ul>
              </div>
            </div>

            <div className={`${styles.section} pt-5 pt-md-0 px-3 px-md-0`}>
              <div
                ref={expandingBoxRef}
                className={`${styles.expandingBox}`}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsVisible(true)}
                onMouseLeave={(event) => {
                  handleMouseLeave(event);
                  setIsVisible(false); // Reset visibility state
                }}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden", // Ensure content doesn't overflow
                }}>
                {!isVisible && (
                  <Image
                    height={900}
                    width={1600}
                    src={mid_video_img}
                    alt="Jaro Education"
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                    }}
                  />
                )}
                {isVisible && (
                  <video
                    className={styles.videoPlayer}
                    width="100%"
                    height="100%"
                    controls
                    autoPlay
                    muted // Ensure video starts playing silently
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                    }}
                    onPause={(e) => e.currentTarget.pause()} // Ensure video pauses properly
                    onPlay={(e) => e.currentTarget.play()} // Ensure video plays properly
                  >
                    <source src={mid_video_link} type="video/mp4" />
                  </video>
                )}
                {isVisible && (
                  <div
                    className={styles.playButton}
                    style={{
                      left: position.x,
                      top: position.y,
                      position: "absolute",
                    }}>
                    <span className={styles["playButton__icon"]}>▶</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerScroll;
