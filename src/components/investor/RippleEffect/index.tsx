import React from "react";
import styles from "./RippleEffect.module.scss";

const RippleEffect = () => {
  return (
    <div className={styles.ripplwrapper}>
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className={`${styles.ripple} ${styles[`ripple-${index + 1}`]}`}
        ></div>
      ))}
    </div>
  );
};

export default RippleEffect;