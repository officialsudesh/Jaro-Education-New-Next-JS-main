"use client";
import React, { useState } from "react";
import { Accordion } from "react-bootstrap";
import styles from "./Accordian.module.scss";
import { JobOpening } from "@/type/career";
import CareersForm from "../../careers-form-popup";
// import Link from "next/link";

interface JobAccordionProps {
  jobinfo: JobOpening[];
}

const JobAccordion: React.FC<JobAccordionProps> = ({ jobinfo }) => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const [showModal, setShowModal] = useState<boolean>(false);
  const handleShow = () => {
    setShowModal(true);
  };
  const handleHide = () => {
    setShowModal(false);
  };

  const toggleAccordion = (eventKey: string) => {
    setActiveKey(activeKey === eventKey ? null : eventKey);
  };

  return (
    <>
      {" "}
      <Accordion
        activeKey={activeKey}
        className={`${styles["jar-accordion-sec"]} jar-openings-accordian`}
      >
        {jobinfo?.map((job, index) => {
          if (!job?.postID) {
            console.warn(
              `Warning: Job at index ${index} has an undefined postID`,
              job
            );
            return null;
          }
          const eventKey = job.postID.toString();

          return (
            <Accordion.Item eventKey={eventKey} key={eventKey}>
              <Accordion.Header onClick={() => toggleAccordion(eventKey)}>
                <div
                  className={`${styles["jar-job-header"]} ${styles["jar-accordion-sec__head"]}`}
                >
                  <div className={`${styles["jar-accordion-sec__head-left"]}`}>
                    <h5
                      className={`raleway-ff fs-24 ${styles["jar-accordion-sec__heading"]}`}
                    >
                      {job.job_title}
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                         <path d="M3.69362 9.9997L0.299331 1.2715C0.0631011 0.664028 0.655441 0.0830877 1.2414 0.289588L1.33375 0.328848L19.3337 9.3288C19.852 9.588 19.8844 10.2975 19.4309 10.6129L19.3337 10.6705L1.33375 19.6705C0.750771 19.962 0.117461 19.426 0.268801 18.8234L0.299331 18.7278L3.69362 9.9997ZM2.4021 2.54007L5.01109 9.2491L11.6387 9.2497C12.0184 9.2497 12.3322 9.5318 12.3818 9.8979L12.3887 9.9997C12.3887 10.3794 12.1065 10.6932 11.7404 10.7428L11.6387 10.7497L5.01109 10.7491L2.4021 17.4593L17.3213 9.9997L2.4021 2.54007Z" fill="#0029A6"/>
                      </svg>
                    </h5>
                    <ul className={styles["jar-accordion-sec__blocklist"]}>
                      <li>{job.location || "Not specified"}</li>
                      <li>{job.jobType || "Not specified"}</li>
                      <li>{job.joblevel || "Not specified"}</li>
                    </ul>
                  </div>
                  <div className={styles["jar-button-group"]}>
                    <div className="btnwhite jar-btn-lg">View Details</div>

                    <div className="btnView jar-btn-lg" onClick={handleShow}>
                      Apply Now
                    </div>
                  </div>
                </div>
              </Accordion.Header>

              {job.description && (
                <Accordion.Body>
                  <div
                    className={styles["jar-accordion-bodycnt"]}
                    dangerouslySetInnerHTML={{
                      __html: job.description,
                    }}
                  />
                </Accordion.Body>
              )}
            </Accordion.Item>
          );
        })}
      </Accordion>
      <CareersForm showModal={showModal} handleHide={handleHide} />
    </>
  );
};

export default JobAccordion;
