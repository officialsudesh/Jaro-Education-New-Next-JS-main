import Link from "next/link";
import React from "react";
import styles from "./thanks_error.module.scss";

const ThanksCompo = () => {
  return (
    <section className="secPad">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <div className="container">
        <div className={`${styles.thankyou}`}>
          <h1>
            Thank you<span>!</span>{" "}
          </h1>
          <p>Your response has been submitted.</p>
          <Link href={"/"} className="btnView mt-4">
            Back To Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ThanksCompo;
