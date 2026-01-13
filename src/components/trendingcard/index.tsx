import React, {memo, useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Card} from "react-bootstrap";
import Duration from "../../../public/svgs/duration.svg";
import Date from "../../../public/svgs/application-date.svg";
import {cardInterface} from "@/type/courseDetails";
// import WaitListModal from "./modal-card";
import styles from "./trendingcard.module.scss";
import Saved from "../../../public/svgs/saved.svg";

import dynamic from "next/dynamic";
const WaitListModal = dynamic(() => import("./modal-card"), {ssr: false});

const TrendingCard: React.FC<cardInterface> = ({
  admissionStatus,
  programmName,
  unviercityName,
  // courses_duration_text,
  duration_years,
  endDate,
  startDate,
  // application_text,
  ctaName,
  ctaLink,
  featureImg,
}) => {
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [formSubmittedStatus, setFormSubmittedStatus] = useState(false);

  const handleFormSubmitStatus = (status: boolean) => {
    setFormSubmittedStatus(status);
    setShowWaitlistModal(false);
  };

  const openModal = () => {
    setShowWaitlistModal(true);
  };

  // console.log(formSubmittedStatus);
  return (
    <Card className={`${styles.degree_card}`}>
      <div className="position-relative">
        <Image
          className={`${styles.saved_icon}`}
          src={Saved}
          alt="Online MBA Degree Programme"
          height={56}
          width={56}
          onClick={openModal}
          loading="lazy"
        />
        <Image
          className={`w-100 ${styles.cardThumb}`}
          src={featureImg}
          alt="Online MBA Degree Programme"
          height={450}
          width={600}
          loading="lazy"
        />
        {admissionStatus && (
          <span className={`${styles.admissions}`}> {admissionStatus}</span>
        )}
      </div>
      <WaitListModal
        show={showWaitlistModal}
        handleClose={() => setShowWaitlistModal(false)}
        onFormSubmit={handleFormSubmitStatus}
      />

      <Card.Body className={`${styles.degree_programme}`}>
        <h5 dangerouslySetInnerHTML={{__html: programmName}}></h5>
        <div dangerouslySetInnerHTML={{__html: unviercityName}}></div>
        <ul>
          <li
            className={`${duration_years == "" || duration_years == undefined ? "d-none" : "d-flex align-items-center"}`}
          >
          {/* <li className="d-flex align-items-center"> */}
            <figure className="me-2 flexnone">
              <Image
                src={Duration}
                alt="Duration Icon"
                height={20}
                width={20}
              />
            </figure>
            <span>Duration : {duration_years}</span>
          </li>
          <li className="d-flex align-items-center">
            <figure className="me-2 flexnone">
              <Image
                src={Date}
                alt="Aplication Date Icon"
                height={20}
                width={20}
              />
            </figure>
            <span>
              Application Closure Date : {startDate} {endDate}
            </span>
          </li>
        </ul>
        {ctaName ? (
          <Link
            href={`/${ctaLink}`}
            className={`${styles.programmeBtn}`}
            target="_blank">
            {ctaName}
          </Link>
        ) : (
          <Link href={`/${ctaLink}`} className={`${styles.programmeBtn}`}>
            View Course
          </Link>
        )}
      </Card.Body>
    </Card>
  );
};

export default memo(TrendingCard);
