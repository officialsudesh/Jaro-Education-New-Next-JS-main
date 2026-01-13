import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa"; // Using react-icons for stars

interface StarBannerProps {
  rating: number;
  width?: number;
  height?: number;
  fill?: string;
}

const StarBanner: React.FC<StarBannerProps> = ({
  rating,
  width = 125,
  height = 24,
  fill = "#000000",
}) => {
  const fullStars = Math.floor(rating); // Number of full stars
  const halfStar = rating % 1 !== 0; // True if there's a half star
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0); // Remaining empty stars
  console.log(width, "width");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
      {[...Array(fullStars)].map((_, i) => (
        <FaStar key={`full-${i}`} size={height} color={fill} />
      ))}
      {halfStar && <FaStarHalfAlt size={height} color={fill} />}
      {[...Array(emptyStars)].map((_, i) => (
        <FaRegStar key={`empty-${i}`} size={height} color={fill} />
      ))}
    </div>
  );
};

export default StarBanner;
