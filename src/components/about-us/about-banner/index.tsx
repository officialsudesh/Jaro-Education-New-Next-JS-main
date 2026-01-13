import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "react-bootstrap";
import { AboutUsBannerProps } from "@/type/aboutusinterface";
import BannerVideo from "./about-video";
import useAnimateSections from "@/hooks/ScrollAnimate";
import styles from "./banner.module.scss";

const AboutBanner: React.FC<AboutUsBannerProps> = ({
  heading,
  image,
  videolink,
}) => {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const animations = [
    {
      selector: ".aboutBanner-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className="secPad mt-3">
      <Container>
        <div className="aboutBanner-gsap-element">
          <div className={`${styles.aboutBannerContent} position-relative`}>
            {!showVideo && (
              <Image
                src={image}
                width={1440}
                height={605}
                alt={"banner image"}
                className={styles.bannerImage}
              />
            )}
            {showVideo && <BannerVideo videourl={videolink} />}

            <div>
              <h2 dangerouslySetInnerHTML={{ __html: `${heading}` }}></h2>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutBanner;
