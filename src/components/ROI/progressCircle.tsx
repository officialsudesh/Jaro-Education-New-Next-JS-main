import React from "react";

interface ProgressCircleProps {
  progress: number;
}

const ProgressCircle: React.FC<ProgressCircleProps> = ({ progress }) => {
  const size = 180;
  const radius = 75;
  const strokeWidth = 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const angle = (progress / 100) * 360;
  const radians = (angle - 90) * (Math.PI / 180);
  const thumbX = 90 + radius * Math.cos(radians);
  const thumbY = 90 + radius * Math.sin(radians);

  return (
    <svg width={size} height={size} viewBox="0 0 180 180">
      {/* Background Circle */}
      <circle
        cx="90"
        cy="90"
        r={radius}
        stroke="#E5F4FF"
        strokeWidth={strokeWidth}
        fill="none"
        opacity="0.3"
      />

      {/* Progress Arc with Transition */}
      <circle
        cx="90"
        cy="90"
        r={radius}
        stroke="#EFB203"
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        transform="rotate(-90 90 90)"
        // style={{
        //   transition: "stroke-dashoffset 0.5s ease-in-out",
        // }}
      />

      {/* Moving Thumb with Transition */}
      <circle
        cx={thumbX}
        cy={thumbY}
        r="7"
        fill="#FFCF24"
        stroke="#FFC000"
        strokeWidth="2"
        // style={{
        //   transition: "cx 0.5s ease-in-out, cy 0.5s ease-in-out",
        // }}
      />
    </svg>
  );
};

export default ProgressCircle;
