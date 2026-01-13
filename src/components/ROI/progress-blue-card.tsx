import React from "react";
import ProgressCircle from "./progressCircle";
import Image from "next/image";
import ideaImg from "../../../public/svgs/idea-svg.svg";
import styles from "./blueCard.module.scss";
interface pregressCard {
  stepCount: number;
  progressData: {
    users: string;
    heading: string;
    subtext: string;
    tips: tipsArr[];
  };
  totalCouts: number;
}
interface tipsArr {
  item: string;
}
const ProgressBlueCard: React.FC<pregressCard> = ({
  stepCount,
  progressData,
  totalCouts,
}) => {
  return (
    <div className={styles.progressBlueCard}>
      <div className={styles.progressBar}>
        <div className={styles.inputRotate}>
          <ProgressCircle progress={((stepCount + 1) / totalCouts) * 100} />
        </div>
        <div className={styles.progressBar__content}>
          <h6 className="fw-bold raleway-ff">
            <h6 className="fw-bold raleway-ff">
              {((stepCount + 1) / totalCouts) * 100}%
            </h6>
          </h6>
          <p className="raleway-ff fs-16 text-white mt-1">completed</p>
        </div>
      </div>
      <p className={styles.users_text}>{progressData.users}</p>
      <h6
        className="fw-bold"
        dangerouslySetInnerHTML={{ __html: `${progressData.heading}` }}
      ></h6>
      <div className={styles.hr_line}></div>

      {progressData.tips.map((i, j) => (
        <p className={styles.descrip} key={j}>
          <Image src={ideaImg} width={28} height={24} alt="img" />
          {i.item}
        </p>
      ))}

      <p className={styles.descrip_text}>{progressData.subtext}</p>
    </div>
  );
};

export default ProgressBlueCard;
