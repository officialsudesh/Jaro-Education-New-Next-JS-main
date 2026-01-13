import Link from "next/link";
import React from "react";
import styles from "./thanks_error.module.scss";
const FiveHundredError = () => {
  return (
    <section className="secPad">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <div className="container">
        <div className={`${styles.thankyou} ${styles.errorpage}`}>
          <h1>
            Error <span>500</span>
          </h1>
          <p className="fw-bold">Internal server error!</p>
          <p>
            The server encountered an internal error and was unable to complete
            your request.
          </p>
          <Link href={"/"} className="btnView mt-4">
            Back To Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FiveHundredError;
