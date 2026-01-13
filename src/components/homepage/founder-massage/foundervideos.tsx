import React, { useState, useEffect, useRef } from "react";
import ReactPlayer from "react-player";
import styles from "./foundersmsgs.module.scss";
import Image from "next/image";
import playingIcon from "../../../../public/svgs/playingvoice.svg";
import maximize from "../../../../public/svgs/maximize.svg";
import speedmeter from "../../../../public/svgs/speedmeter.svg";

// Define prop types for the component
interface FounderVideosProps {
  thumbanialImg: any;
  videoUrl: string;
  videoId: string;
  isPlaying: boolean;
  onPlay: (videoId: string) => void;
  onPause: () => void;
  vttFile: string;
  videoDynamicId: string;
}

// Type for the subtitle object
interface Subtitle {
  startTime: number;
  endTime: number;
  text: string;
}

// Function to parse the .vtt subtitle file and extract subtitles
const parseVtt = (vttText: string): Subtitle[] => {
  const subtitleRegex =
    /(?:\d+\n)?(\d{2}):(\d{2}):(\d{2})[,\.](\d{3}) --> (\d{2}):(\d{2}):(\d{2})[,\.](\d{3})\n([\s\S]+?)(?=\n\d+\n|\n*$)/g;

  const subtitles: Subtitle[] = [];
  let match: RegExpExecArray | null;

  while ((match = subtitleRegex.exec(vttText)) !== null) {
    const startTime = parseFloat(
      `${Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3])}.${
        match[4]
      }`
    );
    const endTime = parseFloat(
      `${Number(match[5]) * 3600 + Number(match[6]) * 60 + Number(match[7])}.${
        match[8]
      }`
    );
    const text = match[9].trim().replace(/\n/g, " "); // Handle multiline subtitles

    subtitles.push({ startTime, endTime, text });
  }

  return subtitles;
};

const FounderVideos: React.FC<FounderVideosProps> = ({
  videoId,
  isPlaying,
  onPlay,
  onPause,
  videoUrl,
  thumbanialImg,
  vttFile,
  videoDynamicId,
}) => {
  const [isClient, setIsClient] = useState(false);
  const [isopenSpeed, setisopenSpeed] = useState(false);
  const [isVideoStarted, setIsVideoStarted] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);

  // Create a reference to the video container
  const videoContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setIsClient(true);

    // Listen for fullscreen changes to detect when exiting fullscreen
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        // Exiting fullscreen
        setIsMaximized(false); // Reset maximized state when fullscreen is exited
      }
    };

    // Add the event listener for fullscreenchange
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange); // For Safari
    document.addEventListener("mozfullscreenchange", onFullscreenChange); // For Firefox
    document.addEventListener("MSFullscreenChange", onFullscreenChange); // For IE/Edge

    // Cleanup on component unmount
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        onFullscreenChange
      );
      document.removeEventListener("mozfullscreenchange", onFullscreenChange);
      document.removeEventListener("MSFullscreenChange", onFullscreenChange);
    };
  }, []);

  const handlePlay = () => {
    setIsVideoStarted(true);
    onPlay(videoId);
  };

  const handlePause = () => {
    onPause();
  };

  // Request fullscreen for the video container
  const requestFullscreen = () => {
    const videoElement = videoContainerRef.current;

    if (videoElement) {
      if (videoElement.requestFullscreen) {
        videoElement.requestFullscreen();
      } else if (videoElement.mozRequestFullScreen) {
        // Firefox
        videoElement.mozRequestFullScreen();
      } else if (videoElement.webkitRequestFullscreen) {
        // Chrome, Safari, Opera
        videoElement.webkitRequestFullscreen();
      } else if (videoElement.msRequestFullscreen) {
        // IE/Edge
        videoElement.msRequestFullscreen();
      }
    }
  };

  const handleMaximizeToggle = () => {
    setIsMaximized(!isMaximized);
    if (!isMaximized) {
      requestFullscreen();
    } else {
      document.exitFullscreen(); // Exit fullscreen when minimizing
    }
  };

  const handleSpeedChange = (newSpeed: React.SetStateAction<number>) => {
    setPlaybackRate(newSpeed);
  };

  const handleSpeedopen = () => {
    setisopenSpeed((Prev) => !Prev);
  };

  const togglePlayaPause = () => {
    if (isPlaying) {
      handlePause();
    } else {
      handlePlay();
    }
  };

  const [currentSubtitle, setCurrentSubtitle] = useState<string>("");
  const [subtitles, setSubtitles] = useState<Subtitle[]>([]);
  // const vttUrl = `${process.env.NEXT_PUBLIC_base_image_url}2025/02/Subtitles.vtt`;
  // console.log(vttUrl, "NEXT_PUBLIC_base_image_url");
  useEffect(() => {
    setIsClient(true);
    const fetchSubtitles = async () => {
      const response = await fetch(
        videoDynamicId === "videoLeft" ? "subtitles.vtt" : "subtitlesright.vtt"
      );
      const vttText = await response.text();
      const parsedSubtitles = parseVtt(vttText);
      setSubtitles(parsedSubtitles);
    };

    fetchSubtitles();
  }, [videoDynamicId]);
  const getCurrentSubtitle = (currentTime: number): string => {
    const subtitle = subtitles.find(
      (subtitle) =>
        currentTime >= subtitle.startTime && currentTime <= subtitle.endTime
    );
    return subtitle ? subtitle.text : "";
  };
  console.log(subtitles, videoDynamicId, "subtitles");

  return (
    <>
      <div
        className={styles.je_v_foundersplayer}
        ref={videoContainerRef}
        onMouseEnter={handlePlay}
        onMouseLeave={handlePause}
      >
        {/* Thumbnail image */}
        {!isVideoStarted && !isPlaying && (
          <div className={styles.poster} onClick={handlePlay}>
            <Image
              src={thumbanialImg}
              alt="Video Thumbnail"
              className={styles.posterImage}
              height={620}
              width={1440}
            />
          </div>
        )}

        {/* Video Player */}
        {isClient && (
          <div
            onClick={togglePlayaPause}
            className={isMaximized ? styles.maximized : styles.minimized}
          >
            <ReactPlayer
              // url={videoUrl}
              url={isVideoStarted ? videoUrl : undefined} // only set URL when play
              mute={true}
              controls={false}
              playing={isPlaying}
              onPlay={handlePlay}
              onPause={handlePause}
              width={"100%"}
              height={isMaximized ? "100vh" : "520px"}
              playbackRate={playbackRate}
              onProgress={(progress) => {
                // Get the subtitle for the current time and set it
                const subtitle = getCurrentSubtitle(progress.playedSeconds);
                setCurrentSubtitle(subtitle);
              }}
              config={{
                file: {
                  tracks: [
                    {
                      kind: "subtitles",
                      src: vttFile,
                      srcLang: "en",
                      label: "English",
                    },
                  ],
                },
              }}
            />
          </div>
        )}
      </div>

      {/* Play and Mute custom Controls */}
      <div
        onMouseEnter={handlePlay}
        onMouseLeave={handlePause}
        className={`${styles.controls_founders} d-md-flex d-block px-3 align-items-center justify-content-center`}
      >
        {isPlaying ? (
          <div
            className={`px-3 gap-2 d-flex align-items-center justify-content-between w-100 ${styles.controlButton}`}
          >
            <Image
              src={playingIcon}
              alt="Video Thumbnail"
              width={60}
              height={44}
              onClick={handlePause}
            />
            <div className="order-0 text-start">
              <span className={`text-white fs-10 ${styles.ccFonts}`}>
                cc / Subtitles
              </span>
              <p className="text-white  fs-14 fw-light">{currentSubtitle}</p>
            </div>
            <div className="d-flex align-items-center gap-2 flex-grow-1 justify-content-end">
              {/* Maximize Button */}
              <Image
                src={maximize}
                alt="Maximize Icon"
                width={44}
                height={44}
                onClick={handleMaximizeToggle}
              />
              <div className="flexnone">
                <Image
                  src={speedmeter}
                  alt="Speed Icon"
                  width={44}
                  height={44}
                  onClick={handleSpeedopen}
                />
                {isopenSpeed && (
                  <div
                    className={`d-flex flex-grow-1 gap-2 align-items-center position-absolute ${styles.speedmeterNum}`}
                  >
                    <span
                      className="fs-12 text-white pb-3"
                      onClick={() => handleSpeedChange(1.5)}
                    >
                      1.5x
                    </span>
                    <span
                      className="fs-12 text-white pb-3"
                      onClick={() => handleSpeedChange(1)}
                    >
                      1x
                    </span>
                    <span
                      className="fs-12 text-white pb-3"
                      onClick={() => handleSpeedChange(2.0)}
                    >
                      2x
                    </span>
                    <span
                      className="fs-12 text-white pb-3"
                      onClick={() => handleSpeedChange(0.5)}
                    >
                      0.5x
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.controlButton}>
            <Image
              src={playingIcon}
              alt="Video Thumbnail"
              width={60}
              height={30}
              onClick={handlePlay}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default FounderVideos;
