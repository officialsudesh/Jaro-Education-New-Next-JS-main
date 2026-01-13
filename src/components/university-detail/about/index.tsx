import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import ReactPlayer from "react-player";
import pause from "../../../../public/images/Icon Frame.svg";
import styles from "./about.module.scss";
import { AboutProps } from "@/type/universitydetails";
import useAnimateSections from "@/hooks/ScrollAnimate";

const About: React.FC<AboutProps> = ({
  heading,
  description,
  image,
  video_link,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isclient, setisclient] = useState(false);

  const handlePlay = () => {
    console.log("Play button clicked");
    setIsPlaying(true);
  };

  const handlePause = () => {
    console.log("Pause triggered");
    setIsPlaying(false);
  };

  // console.log("Video URL:", video_link);
  // console.log("Is Playing:", isPlaying);

  useEffect(() => {
    setisclient(true);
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
    <Container
      className={`primary-container mx-auto ${styles.aboutvideoElement}`}
    >
      <Row
        className={`gx-md-5 mt-md-5 ${styles.aboutvideo} aboutextraImgContent`}
      >
        <Col md={video_link && image ? 6 : 12}>
          <div>
            {heading && (
              <h3
                className="cmn_title raleway-ff mb-3 mb-md-4"
                dangerouslySetInnerHTML={{ __html: heading }}
              ></h3>
            )}
            {description && (
              <div
                className="jar-blocklist jar-blocklist--stars"
                dangerouslySetInnerHTML={{ __html: description }}
              ></div>
            )}
          </div>
        </Col>

        {video_link && image && (
          <Col className="pt-4 pt-md-0" md={6}>
            <div className="position-relative mt-md-0 mt-3">
              <div
                style={{ position: "relative", width: "100%" }}
                className={`${styles.videoWrapper}`}
              >
                {!isPlaying && image && (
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
                      unoptimized
                      src={image}
                      alt="Video Banner"
                      width={568}
                      height={500}
                      className={`${styles.videobaner} jar-radius-32`}
                    />
                    <div className={styles.bannericon}>
                      <Image src={pause} alt="Play" width={56} height={56} />
                    </div>
                  </div>
                )}

                <div style={{ display: isPlaying ? "block" : "none" }}>
                  {isPlaying && video_link && isclient && (
                    <ReactPlayer
                      url={video_link}
                      controls
                      muted
                      playing={isPlaying}
                      width="100%"
                      height="100%"
                      onPause={handlePause}
                    />
                  )}
                </div>
              </div>
            </div>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default About;
