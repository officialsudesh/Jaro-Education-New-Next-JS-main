import React, { useState, useEffect } from "react";
import ReactPlayer from "react-player";
// import styles from "./careersec.module.scss";
// import Image from "next/image";
// import thumbnail from "../../../../public/images/careers-bannerimg.png";
// import playicon from "../../../../public/svgs/playicon.svg";
interface CareersVideoProps {
  videourl: string;
}
const BannerVideo: React.FC<CareersVideoProps> = ({ videourl }) => {
  // console.log(videourl, thumbanil, "thumb");
  const [isClient, setIsClient] = useState(false);
  // const [onHover, setonHover] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  // const [isMuted, setIsMuted] = useState(true);
  // const [isVideoStarted, setIsVideoStarted] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handlePlay = () => {
    setIsPlaying(true);
    // setIsVideoStarted(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  // const toggleMute = () => {
  //   // setIsMuted((prevState) => !prevState);
  // };
  const handlePlayPause = () => {
    if (isPlaying) {
      handlePause();
    } else {
      handlePlay();
    }
  };
  return (
    <>
     
       
        {/* Video Player here with single lnk*/}
        <div onClick={handlePlayPause}>
          {isClient && (
            <ReactPlayer
              url={videourl}
              controls={true}
              muted={true}
              playing={isPlaying}
            //   auttoplay={true}
              width="100%"
              height="500px"
              onPlay={handlePlay}
              onPause={handlePause}
              autoPlay={true}
            />
          )}
        </div>
  
      
    </>
  );
};

export default BannerVideo;
