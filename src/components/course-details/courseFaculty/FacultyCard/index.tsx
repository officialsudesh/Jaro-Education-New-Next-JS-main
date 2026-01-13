import React from "react";
import Image from "next/image";
import styles from "./FacultyCard.module.scss";
import { FacultyMember } from "@/type/courseDetails";

const FacultyCard: React.FC<FacultyMember> = ({
  post_title,
  content,
  featured_image,
  designation,
}) => {
  return (
    <div className={`${styles.faculitycard} jar-radius-32`}>
      <div className={styles.faculitycard__figwrap}>
        <Image
          height={145}
          width={145}
          src={featured_image}
          alt={post_title}
          className={`${styles.faculityprofile} mx-auto`}
        />
        <svg
          width="175"
          height="171"
          className={styles.faculitycard__svgpattern}
          viewBox="0 0 175 171"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M172.256 85.499C172.256 131.339 134.143 168.499 87.1282 168.499C40.1132 168.499 2 131.339 2 85.499M38.9231 17.0791C52.628 7.88255 69.2333 2.49902 87.1282 2.49902C94.7544 2.49902 102.146 3.47676 109.179 5.31069M17.671 37.499C10.3385 47.5671 5.25113 59.2984 3.12038 71.999M171.136 71.999C169.58 62.7255 166.448 53.9688 162.017 45.999M155.333 35.8243C148.316 26.6802 139.41 18.9941 129.179 13.316"
            stroke="#E1E1E1"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className={styles.faculityinfo}>
        <h5 className={`${styles.faculityname} fs-14 poppins-600`}>
          {post_title}
        </h5>

        <p className={`${styles.faculityposition} fs-14`}>{designation}</p>
      {content &&  <div
          className={`${styles.faculitybio} fs-12 jar-clr-88`}
          dangerouslySetInnerHTML={{ __html:`${content}` }}
        ></div>}
        {/* <p>{content}</p> */}
      </div>
    </div>
  );
};

export default FacultyCard;
