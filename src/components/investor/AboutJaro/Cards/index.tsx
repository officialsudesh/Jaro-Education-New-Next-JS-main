import React from "react";
import styles from "./cards.module.scss";
import { AboutJaroProps, CardProps } from "@/type/counterInterface";

const InfoCards: React.FC<AboutJaroProps> = ({ cards, layout }) => {
  return (
    <div className={`${styles["info-cards"]} ${layout === "fullwidth" ? styles.fullwidth : styles.halfwidth}`}>
      {cards.map((card: CardProps, index: number) => (
        <div key={index} className={`${styles['jar-card']} jar-bg-info`}>
          <h3
            className="raleway-ff headinghightlight fw-semibold"
            dangerouslySetInnerHTML={{ __html: `${card.card_title}` }}
            ></h3>
          <p className={`fs-20 ${styles["info-cards__des"]}`}>{card.card_desc}</p>
          {/* Tags */}
          {card.tags && card.tags.length > 0 && (
            <div className={`${styles['jar-tags-container']}`}>
              {card.tags.map((tag, idx) => (
                <span className={`${styles['jar-tag']} fs-14`} key={idx}>{tag}</span>
              ))}
            </div>
          )}

        <div className={`${styles['jar-tags-container']}`}>
          {card.dire_cta_text && card.dire_cta_url && (
              <a
                href={card.dire_cta_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles['jar-tag']} fs-14`}
              >
                {card.dire_cta_text}
              </a>
            )}

            {/* Render Committee CTA */}
            {card.comm_cta_text && card.comm_cta_url && (
              <a
                href={card.comm_cta_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles['jar-tag']} fs-14`}
              >
                {card.comm_cta_text}
              </a>
            )}
        </div>
        </div>
      ))}
    </div>
  );
};

export default InfoCards;
