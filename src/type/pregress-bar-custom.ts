declare module "react-circle-progress-bar" {
  import React from "react";

  export interface CircleProgressBarProps {
    progress: number;
    text?: string;
    strokeWidth?: number;
    background?: string;
    gradient?: { stop: number; color: string }[];
  }

  export const CircleProgressBar: React.FC<CircleProgressBarProps>;
}
