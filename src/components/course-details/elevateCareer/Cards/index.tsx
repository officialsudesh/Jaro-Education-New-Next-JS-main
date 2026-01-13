import React from "react";
import styles from "./cards.module.scss";
import { CardProps } from "@/type/courseDetails";

const CareerCards: React.FC<CardProps> = ({ cards }) => {
  return (
    <>
    {cards.map((card, index) => (
      <>
        <div className="col-md-4">
          <div key={index} className={`${styles["jar-listcard"]} jar-radius-32`}>
            <h3
              className={`raleway-ff fs-24 fw-semibold ${styles['jar-listcard__heading']}`}
              dangerouslySetInnerHTML={{ __html: card.heading }}
            ></h3>
            <p className={`fs-16 ${styles["jar-listcard__des"]}`}>{card.content}</p>
          </div>
        </div>
        </>
      ))}
    </>
  );
};

export default CareerCards;
