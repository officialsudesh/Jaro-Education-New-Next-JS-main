import Link from "next/link";
import React from "react";
import styles from "./thanks_error.module.scss";
const ErrorCompo = () => {
  return (
    <section className="secPad">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <div className="container">
        <div className={`${styles.thankyou} ${styles.errorpage}`}>
          <h1>
            Error <span>404</span>
          </h1>
          <p className="fw-bold">Sorry page not found!</p>
          <p>We couldnt find the page you are looking for.</p>
          <Link href={"/"} className="btnView mt-4">
            Back To Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ErrorCompo;
