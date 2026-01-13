"use client";

import React from "react";
import styles from "./downloadapp.module.scss";
import { DownloadappProps } from "@/type/jaro-connect";
import Link from "next/link";
import Image from "next/image";
import { Col, Container } from "react-bootstrap";

const DownloadAppVideo: React.FC<DownloadappProps> = ({heading_play, baground_video, description_play, play_store_link, apple_store_link}) => {
  return (
    <div className={`${styles.videoContainer} my-md-5`}>
      <video className="video jaroConnectVideo" autoPlay muted loop playsInline>
        <source src={baground_video} type="video/mp4" />
      </video>
      <Container>
        <Col md={5} className="ms-auto position-relative">
            <div className={styles.overlay}>
                <h2 className={`raleway-ff ${styles["videoContainer__heading"]}`}>{heading_play}</h2>
                <p className={`fs-16 text-white`}>{description_play}</p>
                <div className="d-grid d-md-flex gap-3">
                    <Link href={play_store_link} target="_blank">
                        <Image height={52} width={177} src="/images/jaro-connect/googleplay.png" alt=""/>
                     </Link>
                    <Link href={apple_store_link} target="_blank">
                        <Image height={52} width={177} src="/images/jaro-connect/app.png" alt=""/>
                    </Link>
                </div>
            </div>
        </Col>
      </Container>
    </div>
  );
};

export default DownloadAppVideo;
