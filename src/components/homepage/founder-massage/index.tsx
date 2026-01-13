import React, { useState } from "react";
import { Container } from "react-bootstrap";
import FounderVideos from "./foundervideos";
import styles from "./foundersmsgs.module.scss";
import Link from "next/link";
import Image from "next/image";
// import VideoSubtitles from "./videoSubtitles";
import founderImg from "../../../../public/images/founder-thumbanail.png";
// import founderright from "../../../../public/images/founderright.png";
// import founderleft from "../../../../public/images/founderleft.png";
// import { foundersProps } from "@/type/interface";
interface foundersProps {
  thumbanailleft: string;
  thumbanailright: string;
  videourlleft: string;
  videourright: string;
  ctaLink: string;
  ctaName: string;
  title: string;
  description: string;
  leftImg: string;
  rightImg: string;
}

const FounderMassege: React.FC<foundersProps> = ({
  thumbanailleft,
  thumbanailright,
  videourlleft,
  videourright,
  ctaLink,
  ctaName,
  title,
  description,
  leftImg,
  rightImg,
}) => {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const handlePlay = (videoId: string) => {
    setPlayingVideo(videoId);
  };

  const handlePause = () => {
    setPlayingVideo(null);
  };


  return (
    <section className="secPad founder-element">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container className="tertiary-container d-flex gap-4 align-items-center justify-content-center justify-content-lg-between flex-wrap flex-lg-nowrap">
        <div
          className={`${styles.je_v_visible} ${
            playingVideo === "video1" || playingVideo === null
              ? styles.je_v_show
              : styles.je_v_hide
          } order-2 order-lg-1`}
        >
          <FounderVideos
            thumbanialImg={thumbanailleft || founderImg}
            videoId="video1"
            isPlaying={playingVideo === "video1"}
            videoDynamicId="videoLeft"
            onPlay={handlePlay}
            onPause={handlePause}
            videoUrl={videourlleft}
            vttFile="subtitlesright.vtt"
          />
        </div>

        <div className={`${styles.foundersmsgBox} order-1 order-lg-2`}>
          <div
            className={`${styles.founderImgs} d-flex justify-content-center`}
          >
            <Image src={leftImg} width={150} height={150} alt="..." />
            <Image src={rightImg} width={150} height={150} alt="..." />
          </div>
          <div className={`${styles.msgBox}`}>
            <h5
              dangerouslySetInnerHTML={{ __html: title }}
            ></h5>
            <p>{description}</p>
            <div>
              <Link
                href={`/${ctaLink}`}
                className="btnBlueOrg text-center w-100"
              >
                <span className="labelUp">{ctaName}</span>
                <span className="labelUp">{ctaName}</span>
              </Link>
            </div>
          </div>
        </div>

        <div
          className={` ${styles.je_v_visible} ${
            playingVideo === "video2" || playingVideo === null
              ? styles.je_v_show
              : styles.je_v_hide
          } order-3 order-lg-3`}
        >
          <FounderVideos
            thumbanialImg={thumbanailright}
            videoId="video2"
            isPlaying={playingVideo === "video2"}
            videoDynamicId="videoright"
            onPlay={handlePlay}
            onPause={handlePause}
            videoUrl={videourright}
            vttFile="subtitles.vtt"
          />
        </div>
      </Container>
    </section>
  );
};

export default FounderMassege;
