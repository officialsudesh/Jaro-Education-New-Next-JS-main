import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import ReactPlayer from "react-player";
import styles from "./hero.module.scss";
import Image from "next/image";
import useAnimateSections from "@/hooks/ScrollAnimate";
// import thumbImg from "../../../../public/images/privacy-policy-banner.png";
interface refHeroProps {
  thumbImg: string;
  videosrc: string;
  heading: string;
  subheading: string;
}
const HeroSec = ({ thumbImg, videosrc, heading, subheading }: refHeroProps) => {
  // gsap text loading animation
  const animations = [
    {
      selector: ".refral-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);
  const [isClient, setisClient] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  useEffect(() => {
    setisClient(true);
  }, []);
  return (
    <section className="secPad">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <div className={styles.refervideo}>
          <div className={styles.videoWrapper}>
            {!isPlaying && thumbImg && (
              <Image
                src={`${thumbImg}`}
                alt="Video Thumbnail"
                className={` img-fluid ${styles.thumbnail}`}
                width={1300}
                height={420}
                unoptimized
              />
            )}
            {isClient && (
              <ReactPlayer
                url={`${videosrc}`}
                playing={true}
                muted={true}
                controls={false}
                width="100%"
                height="420px"
                loop
                onPlay={() => setIsPlaying(true)}
              />
            )}
          </div>
          <div className={` refral-element ${styles.refervideo__content}`}>
            <div className={styles.refervideo__content__wrap}>
              <h4>{heading}</h4>
              <p>{subheading}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSec;
