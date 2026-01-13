import Image from "next/image";
// import React, { useState, useEffect } from "react";
import ColoredGlobe from "../../../public/svgs/round-colored-globe.svg";
import styles from "./blueCard.module.scss";
import React from "react";

interface pregressCard {
  heading: string;
  subtext: string;
  list: tipsArr[];
}
interface tipsArr {
  item: string;
}

const CalculatingResults: React.FC<pregressCard> = ({
  heading,
  subtext,
  list,
}) => {
  return (
    <>
      {/* {showLoading && ( */}
      <div
        className={`${styles.form_ques} d-flex flex-column justify-content-between gap-5`}
      >
        <figure className={`text-center ${styles.rotateInfinate}`}>
          <Image src={ColoredGlobe} alt={"img"} width={190} height={190} />
        </figure>
        <h3 className={styles.qheading}>{heading}</h3>
        <ul className={`ps-5 ${styles.content}`}>
          {list.map((item, j) => (
            <li key={j} className="d-flex align-items-center">
              <p className="fs-16">{item.item}</p>
            </li>
          ))}
        </ul>

        <h4 className="fs-24 fw-bolder raleway-ff">{subtext}</h4>
      </div>
      {/* )} */}
    </>
  );
};

export default CalculatingResults;
