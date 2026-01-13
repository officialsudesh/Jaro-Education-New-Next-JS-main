"use client";

import React from "react";
import styles from "./banner.module.scss";
import { BannerVideoProps } from "@/type/jaro-connect";
import Link from "next/link";
import { Col, Container } from "react-bootstrap";

const BannerVideo: React.FC<BannerVideoProps> = ({
  heading,
  description,
  explore_text,
  explore_url,
  faq_cta,
  faq_cta_url,
  video_link,
}) => {
  return (
    <div className={`${styles.videoContainer} my-4 my-md-0`}>
      {/* Background Video */}
      <video className="video" autoPlay muted loop playsInline>
        <source src={video_link} type="video/mp4" />
      </video>

      {/* Overlay Content */}
      <Container>
        <Col
          md={8}
          className={`me-md-auto position-relative ${styles.gridwrap}`}
        >
          <div className={styles.overlay}>
            <h1 className={`raleway-ff ${styles["videoContainer__heading"]}`}>
              {heading}
            </h1>
            <p className={`fs-20 ${styles["videoContainer__des"]}`}>
              {description}
            </p>
            <div className={styles["jaro-btn-group"]}>
              <Link
                className={`${styles["jaro-btn"]} ${styles["jaro-btn--yellow"]}`}
                href={explore_url}
              >
                {explore_text}
              </Link>
              <Link
                className={`${styles["jaro-btn"]} ${styles["jaro-btn--white"]}`}
                href={faq_cta_url}
              >
                {faq_cta}
              </Link>
            </div>
          </div>
        </Col>
      </Container>
    </div>
  );
};

export default BannerVideo;
