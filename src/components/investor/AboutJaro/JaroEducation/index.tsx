import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./JaroEducation.module.scss";
import { SubSectionTitle } from "@/components/homepage/common-heading";
import { sectionTitle } from "@/type/interface";
import RippleEffect from "../../RippleEffect";

interface JaroEducationProps extends sectionTitle {
  heading: string;
  image: string;
  cards: { content: string }[];
  counts: { id: number; title: string; count: number }[];
}

const JaroEducation: React.FC<JaroEducationProps> = ({ counts, cards, image, heading }) => {
  const parsedCounts = counts.map((item) => ({
    ...item,
    numericCount: parseInt((item.count as unknown as string).replace(/[^\d]/g, ''), 10), // Ensure item.count is treated as a string
  }));

  const [countsState, setCounts] = useState<number[]>(parsedCounts.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prevCounts) =>
        prevCounts.map((count, index) =>
          count < parsedCounts[index].numericCount
            ? count + Math.ceil((parsedCounts[index].numericCount - count) / 10)
            : count
        )
      );
    }, 50);

    return () => clearInterval(interval);
  }, [parsedCounts]);

  return (
    <div>
      <div className="text-center jar-spacing-60">
        <SubSectionTitle size="large" titletext={heading} />
      </div>
      <div className={`${styles.jaroSection} position-relative pb-md-5`}>
        <RippleEffect />
        <div className={`${styles.counterlogowrap} mx-auto jar-flex-vcenter position-relative`}>
          {/* Counter Section */}
          <div className={styles.counterSection}>
            {counts.map((item, index) => (
              <div key={item.id} className={`${styles.counterItem} text-center jar-flex-vcenter flex-column`} data-index={index}>
                <h3 className={`${styles.counterValue} fs-24 poppins-700`}>
                  <i>{countsState[index]}+</i>
                </h3>
                <p className={styles.counterLabel}>{item.title}</p>
              </div>
            ))}
          </div>

          {/* Logo Image */}
          <div className={`${styles["jar-logocontainer"]} d-flex`}>
            <Image src={image} alt="Jaro Logo" height={291} width={291} />
          </div>
        </div>

        {/* Cards Section */}
        <div className={styles["text-cardgroup"]}>
          {cards.map((card, index) => (
            <div key={index} className={styles["text-card"]} data-index={index}>
              <p className={styles["text-card-cnt"]}>{card.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JaroEducation;