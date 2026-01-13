import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";

// Type for the subtitle object
interface Subtitle {
  startTime: number;
  endTime: number;
  text: string;
}

// Function to parse the .vtt subtitle file and extract subtitles
const parseVtt = (vttText: string): Subtitle[] => {
  const subtitleRegex =
    /(\d{2}):(\d{2}):(\d{2})\.(\d{3}) --> (\d{2}):(\d{2}):(\d{2})\.(\d{3})\n([\s\S]+?)(?=\n\d{2}:\d{2}|\n*$)/g;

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

const VideoSubtitles: React.FC = () => {
  const [isClient, setIsClient] = useState<boolean>(false);
  const [currentSubtitle, setCurrentSubtitle] = useState<string>("");
  const [subtitles, setSubtitles] = useState<Subtitle[]>([]);
  const vttUrl = `${process.env.NEXT_PUBLIC_base_image_url}2025/02/Subtitles.vtt`;
  // console.log(vttUrl, "NEXT_PUBLIC_base_image_url");
  useEffect(() => {
    setIsClient(true);
    const fetchSubtitles = async () => {
      const response = await fetch("subtitles.vtt");
      const vttText = await response.text();
      const parsedSubtitles = parseVtt(vttText);
      setSubtitles(parsedSubtitles);
    };

    fetchSubtitles();
  }, []);
  const getCurrentSubtitle = (currentTime: number): string => {
    const subtitle = subtitles.find(
      (subtitle) =>
        currentTime >= subtitle.startTime && currentTime <= subtitle.endTime
    );
    return subtitle ? subtitle.text : "";
  };
  // console.log(subtitles, "subtitles");
  return (
    <div>
      {isClient && (
        <div>
          <ReactPlayer
            url="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" // Replace with your actual video URL
            controls={true}
            width="100%"
            height="auto"
            onProgress={(progress) => {
              // Get the subtitle for the current time and set it
              const subtitle = getCurrentSubtitle(progress.playedSeconds);
              setCurrentSubtitle(subtitle);
            }}
          />

          {/* Display the subtitle in the <p> tag */}
          <p>{currentSubtitle}</p>
        </div>
      )}
    </div>
  );
};

export default VideoSubtitles;
