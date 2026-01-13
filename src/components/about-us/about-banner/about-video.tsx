import React, {useState, useEffect} from "react";
import ReactPlayer from "react-player";

interface CareersVideoProps {
  videourl: string;
}

const BannerVideo: React.FC<CareersVideoProps> = ({videourl}) => {
  const [isClient, setIsClient] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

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
            height="605px"
            onPlay={handlePlay}
            onPause={handlePause}
            autoPlay={true}
            loop={false}
          />
        )}
      </div>
    </>
  );
};

export default BannerVideo;
