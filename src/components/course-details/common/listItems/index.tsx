import React from "react";
import {HighlightListProps} from "@/type/courseDetails";
import Image from "next/image";
import styles from "./list-items.module.scss";

const ListItems: React.FC<HighlightListProps> = ({
  highlights,
  variant = "default",
  subItems = {},
}) => {
  return (
    <ul
      className={`${styles["jar-block-list"]} ${
        variant === "tick" ? styles["jar-block-list--tick"] : ""
      }  fs-16 jar-customlist`}>
      {highlights.map((item, index) => (
        <li
          key={index}
          className={`${styles["jar-block-list__item"]} ${
            variant === "tick" ? styles["jar-block-list__item--tick"] : "h"
          }`}>
          {variant === "tick" && (
            <div className={styles["tick-icon"]}>
              <Image
                height={16}
                width={16}
                src="/svgs/tick.svg"
                alt="Jaro Education"
              />
            </div>
          )}
          {item}

          {subItems[item] && subItems[item].length > 0 && (
            <ul className={styles["sub-list"]}>
              {subItems[item].map((subItem, subIndex) => (
                <li key={subIndex} className={styles["sub-list__item"]}>
                  {subItem}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ListItems;
