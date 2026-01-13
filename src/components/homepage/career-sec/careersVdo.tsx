import React, {useState, useEffect} from "react";
import ReactPlayer from "react-player";
import styles from "./careersec.module.scss";
import Image from "next/image";
// import thumbnail from "../../../../public/images/careers-bannerimg.png";
import playicon from "../../../../public/svgs/playicon.svg";
interface CareersVideoProps {
  videourl: string;
  thumbanil: string;
}
const CareersVideo: React.FC<CareersVideoProps> = ({videourl, thumbanil}) => {
  // console.log(videourl, thumbanil, "thumb");
  const [isClient, setIsClient] = useState(false);
  const [onHover, setonHover] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted] = useState(true);
  const [isVideoStarted, setIsVideoStarted] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handlePlay = () => {
    setIsPlaying(true);
    setIsVideoStarted(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  // const toggleMute = () => {
  //   setIsMuted((prevState) => !prevState);
  // };
  // const handlePlayPause = () => {
  //   if (isPlaying) {
  //     handlePause();
  //   } else {
  //     handlePlay();
  //   }
  // };
  console.log(onHover, "onHover");
  return (
    <>
      <div
        className={`${styles.je_v_careerplayer} ${
          onHover ? styles.cursorVideo : ""
        }`}
        onMouseEnter={() => setonHover(true)}
        onMouseLeave={() => setonHover(false)}>
        {/* Thumbnail image*/}
        {!isVideoStarted && (
          <div
            className={`${styles.poster}  ${onHover ? styles.cursorVideo : ""}`}
            // onClick={handlePlay}
            // onMouseEnter={() => setonHover(true)}
            // onMouseLeave={() => setonHover(false)}
          >
            <Image
              src={`${thumbanil}`}
              alt="Video Thumbnail"
              className={styles.posterImage}
              height={620}
              width={1440}
            />
            <div className={styles.playButton}>
              <Image
                src={playicon}
                alt="Video Thumbnail"
                // className={styles.posterImage}
                height={120}
                width={120}
              />
            </div>
          </div>
        )}

        {/* Video Player here with single lnk*/}
        <div>
          {isClient && (
            <ReactPlayer
              url={videourl}
              controls={true}
              muted={isMuted}
              playing={isPlaying}
              width="100%"
              height="620px"
              onPlay={handlePlay}
              onPause={handlePause}
              className={styles.r_videoPlayer}
              autoPlay={true}
              loop={false}
            />
          )}
        </div>
      </div>
      {/* Play and Mute custom Controls */}
      {/* <div className={styles.controls}>
        {isPlaying ? (
          <div onClick={handlePause} className={styles.controlButton}>
            ▐▐
          </div>
        ) : (
          <div onClick={handlePlay} className={styles.controlButton}>
            ▶
          </div>
        )}
        <div onClick={toggleMute} className={styles.controlButton}>
          {isMuted ? "🔊" : "🔇"}
        </div>
      </div> */}
    </>
  );
};

export default CareersVideo;
