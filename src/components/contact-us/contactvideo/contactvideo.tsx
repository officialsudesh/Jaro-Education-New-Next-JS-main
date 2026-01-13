import React, {useState, useEffect} from "react";
import ReactPlayer from "react-player";
import Image from "next/image";
import playicon from "../../../../public/svgs/playicon.svg";
import styles from "./contactvideo.module.scss";
// import thumbanilImg from "../../../../public/images/contactvideo.png";
interface CareersVideoProps {
  videourl: string;
  thumbanil: string;
}

const ContactVideo: React.FC<CareersVideoProps> = ({videourl, thumbanil}) => {
  const [isClient, setIsClient] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted] = useState(true);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  return (
    <div className={`pointer ${styles.contactvodeoplayer}`}>
      {!isPlaying && (
        <div onClick={handlePlayPause}>
          {thumbanil && (
            <Image
              src={thumbanil}
              alt="Video Jaro Education"
              layout="fill"
              objectFit="cover"
            />
          )}
          <div>
            {playicon && (
              <Image
                src={playicon}
                alt="Jaro Education"
                width={64}
                height={64}
                className={styles.playicon}
              />
            )}
          </div>
        </div>
      )}
      {isClient && (
        <div onClick={handlePlayPause}>
          <ReactPlayer
            url={videourl}
            playing={isPlaying}
            muted={isMuted}
            controls={false}
            width="100%"
            height="650px"
            onPlay={handlePlay}
            onPause={handlePause}
            autoplay={true}
          />
        </div>
      )}
    </div>
  );
};

export default ContactVideo;
