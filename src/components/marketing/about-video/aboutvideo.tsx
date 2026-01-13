import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import styles from "./aboutvideo.module.scss";
import ReactPlayer from "react-player";
import Image from "next/image";
import pause from "../../../../public/images/Icon Frame.svg";
import { AboutvideoProps } from "@/type/in-demand-course";
import useAnimateSections from "@/hooks/ScrollAnimate";

const Aboutvideo: React.FC<AboutvideoProps> = ({
  heading,
  image,
  description,
  video_link,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  // const handlePause = () => {
  //   setIsPlaying(false);
  // };

  useEffect(() => {
    setIsClient(true);
  }, []);

  const animations = [
    {
      selector: ".aboutvideo-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.5,
    },
  ];
  useAnimateSections(animations);

  return (
    <Container className="primary-container aboutvideo-element">
      <div className={styles.aboutvideo}>
        <Row className="align-items-center">
          <Col md={6}>
            <h2>{heading}</h2>
            <div dangerouslySetInnerHTML={{ __html: description }}></div>
          </Col>
          <Col md={6}>
            <div className="position-relative mt-md-0 mt-3">
              {isClient && video_link && isPlaying ? (
                <ReactPlayer
                  url={video_link}
                  controls
                  muted
                  playing={isPlaying}
                  width="100%"
                  height="100%"
                  // onPause={handlePause}
                />
              ) : (
                !isPlaying && (
                  <div
                    className={styles.videoimg}
                    onClick={handlePlay}
                    style={{
                      position: "relative",
                      cursor: "pointer",
                      width: "100%",
                    }}
                  >
                    <Image
                      src={image}
                      alt="Video Banner"
                      width={568}
                      height={300}
                      className={styles.videobaner}
                    />
                    <div className={styles.bannericon}>
                      <Image
                        src={pause}
                        alt="Play Button"
                        width={56}
                        height={56}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default Aboutvideo;
