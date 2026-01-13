import React, { useState } from "react";
import Image from "next/image";
import styles from "./choosejaro.module.scss";
import { ChooseJaroProps } from "@/type/career";
import { Col, Container } from "react-bootstrap";

const ChooseJaro: React.FC<ChooseJaroProps> = ({ heading, cards}) => {
  const [expandedId, setExpandedId] = useState<number | null>(cards[0].id);

  const handleExpand = (id: number) => {
    setExpandedId(id);
  };

  const handleMouseEnter = (id: number) => {
    setExpandedId(id);
  };

  return (
    <section className="jar-spacing-60">
        <Container>
            <Col className="mx-auto" md={11}>
                <h2 className={`raleway-ff ft_36 mb-4 mb-md-5 text-center`}>{heading}</h2>
                <div className={styles["card-container"]}>
                    {cards.map((card) => (
                    <div
                        key={card.id}
                        className={`${styles["card"]} ${expandedId === card.id ? styles["expanded"] : ""}`}
                        onClick={() => handleExpand(card.id)}
                        onMouseEnter={() => handleMouseEnter(card.id)}
                    >
                        <div className={styles["card-image"]}>
                        <Image
                            width={expandedId === card.id ? 448 : 216}
                            height={520}
                            src={card.image}
                            alt={card.titles}
                        />
                        </div>
                        <div className={styles["card-body"]}>
                        <h3 className={`${styles["card-title"]} fs-24`}>{card.titles}</h3>
                        <p className={`${styles["card-description"]} fs-14`}>{card.sub_tiltes}</p>
                        </div>
                    </div>
                    ))}
                </div>
            </Col>
        </Container>
    </section>
  );
};

export default ChooseJaro;
