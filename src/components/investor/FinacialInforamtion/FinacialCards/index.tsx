import React from "react";
import Image from "next/image";
import { Col } from "react-bootstrap";
import styles from "./FinacilaCards.module.scss";

interface FinancialCardProps {
  imageUrl: string;
  heading: string;
  description: string;
  linkText: string;
  linkUrl: string;
  isHorizontal?: boolean;
}

const FinancialCards: React.FC<FinancialCardProps> = ({
  imageUrl,
  heading,
  description,
  linkText,
  linkUrl,
  isHorizontal = false,
}) => {
  return (
    <Col className="mx-auto" md={isHorizontal ? 6 : 12}>
      <div
        className={`${styles["jar-imagethumanil"]} ${
          isHorizontal ? "" : styles["jar-imagethumanil--horizontal"]
        }`}
      >
        <Image
          src={imageUrl}
          alt={heading}
          className={`${styles["jar-imagethumanil__fig"]}`}
          height={isHorizontal ? 369 : 369}
          width={isHorizontal ? 541 : 645}
        />

        {/* Card body */}
        <div
          className={`${styles["jar-imagethumanil__body"]} ${
            isHorizontal ? "" : styles["jar-imagethumanil__body--white"]
          }`}
        >
          <h4
            className={`${styles["jar-imagethumanil__heading"]} ${
              isHorizontal ? "fw-semibold" : "poppins-700 jar-clr-graydark"
            }`}
          >
            {heading}
          </h4>
          <p
            className={` ${isHorizontal ? "fs-14" : "fs-20 jar-clr-graylght"} ${
              styles["jar-imagethumanil__des"]
            }`}
          >
            {description}
          </p>
          <a
            href={linkUrl}
            download
            className={`mx-md-auto mt-1 jar-link  poppins-700 ${
              isHorizontal ? "jar-link--white" : "jar-link--graydark"
            }`}
          >
            {linkText}{" "}
            <svg
            className="ms-md-0 ms-1"
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
            >
              <path
                d="M7.35547 2.38632L12.7497 7.53533L7.35547 12.6843"
                stroke="#6D758F"
                stroke-width="1.125"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12.7499 7.53574L2.25 7.53574"
                stroke="#6D758F"
                stroke-width="1.125"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </Col>
  );
};

export default FinancialCards;
