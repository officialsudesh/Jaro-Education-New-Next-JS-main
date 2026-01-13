// import ListItems from "@/components/course-details/common/listItems";
import { TabContentProps } from "@/type/courseDetails";
import React from "react";
import styles from "./tabcontent.module.scss";

const TabContent: React.FC<TabContentProps> = ({
  heading,
  subheading,
  faculty_points,
  keyPointers,
  pointstitle,
}) => {
  return (
    <div className="jar-rec jar-radius-32 p-4">
      <h2 className={`cmn_title raleway-ff mb-2 ${styles["jar-mob_title"]}`}>
        {heading}
      </h2>
      <p className={`fs-20 ${styles["jar-tabs-des"]}`}>{subheading}</p>
      {faculty_points.length > 0 && faculty_points && (
        <div className={styles["jar-keypoint-list"]}>
          {faculty_points.map((point, index) => (
            <div key={index} className={styles["jar-keypoint-list__item"]}>
              <p
                className={`${styles["jar-keypoint-list__des"]} fs-24`}
                dangerouslySetInnerHTML={{ __html: point.title }}
              />
            </div>
          ))}
        </div>
      )}

      <div className={`${styles["jar-tabs-blocklist"]}`}>
        <h5 className="fs-16 mb-3">{pointstitle}</h5>
        {/* <ListItems highlights={highlights} /> */}
        <div
          className={styles["jar-blocklist-container"]}
          dangerouslySetInnerHTML={{ __html: keyPointers }}
        />
      </div>
    </div>
  );
};

export default TabContent;
