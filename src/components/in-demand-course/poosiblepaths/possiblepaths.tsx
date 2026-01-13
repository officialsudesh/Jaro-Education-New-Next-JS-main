import React from "react";
import styles from "./possblepath.module.scss";
import { PossibleProps } from "@/type/in-demand-course";
import useAnimateSections from "@/hooks/ScrollAnimate";

const Possiblepaths: React.FC<PossibleProps> = ({ heading, points }) => {
  const animations = [
    {
      selector: ".posiblepath-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.3,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.path_posible}`}>
      <div className="container">
        <h2 className="text-center">{heading}</h2>
        <div dangerouslySetInnerHTML={{ __html: `${points}` }}></div>
      </div>
    </section>
  );
};

export default Possiblepaths;
