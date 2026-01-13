import React, { useState } from "react";
import styles from "./criticalskills.module.scss";
import { CriticalProps } from "@/type/in-demand-course";
import { Row, Col } from "react-bootstrap";
import useAnimateSections from "@/hooks/ScrollAnimate";
import Link from "next/link";

const Criticalskill: React.FC<CriticalProps> = ({ heading, tags }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedTags = showAll ? tags : tags.slice(0, 10);
  console.log("tags", tags);

  const animations = [
    {
      selector: ".critical-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.3,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.path_posible}`}>
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <div className="primary-container">
        <h2
          className="text-center pb-4 mb-3 cmn_title"
          dangerouslySetInnerHTML={{ __html: heading }}
        ></h2>

        <Row className={`${styles.mini_row}`}>
          {displayedTags.map((itm) => (
            <>
              <Col className={`${styles.mini_col}`} md={2}>
                <p dangerouslySetInnerHTML={{ __html: itm.title }}></p>
              </Col>
            </>
          ))}
        </Row>

        <div className="text-md-start text-center mt-md-0 pt-md-2 mt-4 pt-3">
          {tags.length > 10 && (
            <Link
              className="fs-16"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setShowAll(!showAll);
              }}
            >
              {showAll ? "Show Less" : `+${tags.length - 10} more`}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default Criticalskill;
