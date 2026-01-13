import { SectionTitleProps } from "@/type/courseDetails";
import React from "react";
import styles from "./common.module.scss"

export const SectionTitle: React.FC<SectionTitleProps> = ({ titletext, description }) => {
  return (
    <>
        <h3
        className="text-center cmn_title raleway-ff mb-3 mb-md-4"
        dangerouslySetInnerHTML={{ __html: `${titletext}` }}
        ></h3>
        <p className={`fs-24 ${styles['jar-section-des']}`}>{description}</p>
    </>
  );
};
