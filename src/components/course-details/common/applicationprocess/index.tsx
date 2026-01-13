import React from "react";
import styles from "../../../course-details/admission/admission.module.scss";

interface NumbersSectionProps {
  numbersSection: { id?: number; count: string; heading: string }[];
  pheading: string;
}

const ApplicationProcess: React.FC<NumbersSectionProps> = ({
  numbersSection,
  pheading,
}) => {
  return (
    <>
      {numbersSection && numbersSection.length > 0 && (
        <div
          className="mx-auto pt-4 pt-md-0 mb-md-5 mb-4"
          style={{ maxWidth: "90%" }}
        >
          <h4
            className={`fs-24 text-center mb-4 pb-md-2 ${styles["jar-process-heading"]}`}
          >
            {pheading}
          </h4>
          <div className={styles["jar-recbox"]}>
            <ol className={`${styles["jar-number-list"]} text-center`}>
              {numbersSection.map((item) => (
                <li
                  className={`${styles["jar-number-list__item"]} jar-flex-vcenter`}
                  key={item.id}
                >
                  <span className={`${styles["jar-number"]} poppins-500`}>
                    {item.count}
                  </span>
                  <p className={`${styles["jar-number-list__des"]} fs-16`}>
                    {item.heading}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </>
  );
};

export default ApplicationProcess;
