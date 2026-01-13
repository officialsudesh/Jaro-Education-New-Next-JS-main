import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { learnersProps } from "@/type/interface";
import Image from "next/image";
import styles from "./satisfieddemo.module.scss";
import ReactPlayer from "react-player";
import playicon from "../../../public/svgs/playicon.svg";
import { Container } from "react-bootstrap";
import Arrow from "../../../public/svgs/trending-arrow.svg";
import useAnimateSections from "@/hooks/ScrollAnimate";

const SlickSliderDemo: React.FC<{ satisfiedData: learnersProps }> = ({
  satisfiedData,
}) => {
  const [mainSlider, setMainSlider] = useState<Slider | undefined>(undefined);
  const [navSlider, setNavSlider] = useState<Slider | undefined>(undefined);
  const mainSliderRef = useRef<Slider | null>(null);
  const navSliderRef = useRef<Slider | null>(null);
  const [videoUrlLink, setVideourl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  console.log(activeSlide, "idx");

  const toggleMute = () => {
    setIsMuted((prevState) => !prevState);
  };

  const handlePlay = (url: string, idx: number) => {
    setIsPlaying(true);
    setVideourl(url);
    setActiveSlide(idx);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  useEffect(() => {
    if (mainSliderRef.current && navSliderRef.current) {
      setMainSlider(mainSliderRef.current);
      setNavSlider(navSliderRef.current);
    }
  }, []);
  const nextClick = () => {
    mainSliderRef.current?.slickNext();
    handlePause();
  };
  const prevClick = () => {
    mainSliderRef.current?.slickPrev();
    handlePause();
  };

  // gsap text loading animation
  const animations = [
    {
      selector: ".satisified-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  const playerContainerRef = useRef(null);

  useEffect(() => {
    if (!playerContainerRef.current) return;
    const currentSlide = document.querySelector(
      ".imgs_vdo_swiper .slick-slide.slick-current .vdo_height"
    );
    if (currentSlide && playerContainerRef.current) {
      currentSlide.appendChild(playerContainerRef.current);
    }
  }, [activeSlide, videoUrlLink]);

  return (
    <section className={`secPad ${styles.learnersSec} satisified-element`}>
      <Container>
        <h3
          className="text-center ft_64 raleway-ff fw-semibold"
          dangerouslySetInnerHTML={{
            __html: `${satisfiedData.heading}`,
          }}
        ></h3>

        <hr className={styles.hrule} />
        <div className="satisfied_slider">
          <div className="d-flex align-content-center justify-content-center justify-content-md-end mb-4 md-mb-0 gap-3">
            <div className="custom-arrow-satisfied pointer custom-prev-satisfied d-flex align-content-center pointer">
              <Image
                src={Arrow}
                alt="Arrow"
                height={18}
                width={40}
                onClick={prevClick}
              />
            </div>{" "}
            <div className="custom-arrow-satisfied pointer custom-next-satisfied d-flex align-content-center pointer">
              <Image
                src={Arrow}
                alt="Arrow"
                height={18}
                width={40}
                onClick={nextClick}
              />
            </div>
          </div>
          {/* Main Slider */}
          <Slider
            className="content_swiper"
            ref={mainSliderRef}
            asNavFor={navSlider}
            arrows={true}
            infinite
            speed={1500}
            initialSlide={0}
          >
            {satisfiedData &&
              satisfiedData.testimonial_posts.map((item, index) => (
                <div key={index} className={`content ${styles.slidercontent}`}>
                  <h5 className="fs-36 raleway-ff fw-medium">
                    {`#${index + 1} ${item.post_title}`}
                  </h5>
                  <h6 className="fs-20 poppins-400 mb-3">
                    {item.sub_description}
                  </h6>
                  <p className="fs-14">{item.content}</p>
                </div>
              ))}
          </Slider>

          {/* Thumbnail Navigation Slider */}
          <Slider
            ref={navSliderRef}
            asNavFor={mainSlider}
            slidesToShow={5}
            speed={900}
            focusOnSelect
            className="imgs_vdo_swiper pointer"
            arrows={false}
            initialSlide={0}
            beforeChange={(oldIndex, newIndex) => setActiveSlide(newIndex)}
            responsive={[
              {
                breakpoint: 1024,
                settings: {
                  slidesToShow: 5,
                  slidesToScroll: 1,
                },
              },
              {
                breakpoint: 768,
                settings: {
                  slidesToShow: 2.8,
                  slidesToScroll: 1,
                  centerMode: true,
                },
              },
              {
                breakpoint: 480,
                settings: {
                  slidesToShow: 1.1,
                  slidesToScroll: 1,
                  centerMode: true,
                },
              },
            ]}
          >
            {satisfiedData &&
              satisfiedData.testimonial_posts.map((items, idx) => (
                <div className="h-100 w-100" key={idx}>
                  <div className={`vdo_height h-100 ${styles.learners_video}`}>
                    {/* Thumbnail */}
                    {videoUrlLink !== items.video_link ? (
                      <div
                        className={`posterthumb w-100 ${styles.poster}`}
                        onClick={() => handlePlay(items.video_link, idx)}
                      >
                        <Image
                          src={items.featured_image}
                          alt="Video Thumbnail"
                          className={`img-fluid object-fit-cover h-100 ${styles.posterImage}`}
                          height={200}
                          width={350}
                        />
                        {items.video_link && (
                          <div className={`playIcon ${styles.playButton}`}>
                            <Image
                              src={playicon}
                              alt="Play Icon"
                              height={48}
                              width={48}
                              className="img-fluid"
                            />
                          </div>
                        )}
                      </div>
                    ) : null}

                    {/* Only Render Video for Active Slide with Matching Video URL */}
                    {/* {videoUrlLink === items.video_link &&
                      activeSlide === idx &&
                      isClient && (
                        <div className="extra-div" key={videoUrlLink}>
                          <ReactPlayer
                            key={videoUrlLink}
                            url={items.video_link}
                            controls={false}
                            muted={isMuted}
                            playing={isPlaying}
                            width="100%"
                            height="100%"
                            onPause={handlePause}
                            className={styles.r_videoPlayer}
                          />
                        </div>
                      )} */}

                    {/* Custom Controls */}
                    {videoUrlLink === items.video_link &&
                      activeSlide === idx &&
                      isPlaying && (
                        <div className={`d-flex ${styles.controls}`}>
                          <div
                            onClick={handlePause}
                            className={styles.controlButton}
                          >
                            ▐▐
                          </div>
                          <div
                            onClick={toggleMute}
                            className={styles.controlButton}
                          >
                            {isMuted ? "🔇" : "🔊"}
                          </div>
                        </div>
                      )}
                  </div>
                </div>
              ))}
          </Slider>
        </div>
        <div
          ref={playerContainerRef}
          style={{ width: "100%", height: "100%" }}
          className="react-player-wrapper"
          onClick={() => handlePlay(videoUrlLink, activeSlide)}
        >
          {videoUrlLink && (
            <ReactPlayer
              url={videoUrlLink}
              playing={isPlaying}
              muted={isMuted}
              controls={false}
              width="100%"
              height="100%"
              onPause={handlePause}
              className={styles.r_videoPlayer}
            />
          )}
        </div>
      </Container>
    </section>
  );
};

export default SlickSliderDemo;
