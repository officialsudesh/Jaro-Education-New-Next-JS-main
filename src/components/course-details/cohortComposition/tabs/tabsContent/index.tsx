import React from "react";
import {TabContentVProps} from "@/type/courseDetails";
import styles from "./tabcontent.module.scss";
import Image from "next/image";

const TabContent: React.FC<TabContentVProps> = ({
  heading,
  expheading,
  industry,
  experience,
}) => {
  // Convert all item.number values to numbers, fallback to 0 if undefined
  //  const industryNumbers = industry?.map(item => Number(item.number) || 0) || [];

  //  const maxNumber = industryNumbers.length > 0 ? Math.max(...industryNumbers) : 1;

  return (
    <div className={styles["jar-tabcards-container"]}>
      {/* By Industry Card */}
      {industry && industry.length > 0 && (
        <div className="jar-rec jar-radius-32 p-4">
          {heading && (
            <h5
              className={`fs-24 font-semibold text-center mb-4 pb-md-2 ${styles["jar-cardheading"]}`}>
              {heading}
            </h5>
          )}
          <div className={styles["jar-industry-wraper"]}>
            {industry.map((item, index) => {
              const numberValue = parseFloat(
                item.number?.toString().replace("%", "").trim() || "0"
              );
              const progressPercent = isNaN(numberValue) ? 0 : numberValue;

              return (
                <div key={index}>
                  <div className="d-flex justify-content-between w-100 mb-2">
                    <h6 className="fs-12 font-medium">{item.name}</h6>
                    <p className="fs-12 text-gray-600">
                      <span>
                        {item.number}
                        {item.numsuffix}
                      </span>{" "}
                      Users
                    </p>
                  </div>
                  {/* Progress bar based on item.number */}
                  <div
                    style={{
                      height: "8px",
                      width: "100%",
                      backgroundColor: "#EEF8FE",
                      borderRadius: "8px",
                      overflow: "hidden",
                    }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${progressPercent}%`,
                        borderRadius: "8px",
                        backgroundColor: "#056DA9",
                        transition: "width 0.3s ease",
                      }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Work Experience Card */}
      {experience && experience.length > 0 && (
        <div className="jar-rec jar-radius-32 p-4">
          {expheading && (
            <h5
              className={`fs-24 font-semibold text-center mb-4 ${styles["jar-cardheading"]}`}>
              {expheading}
            </h5>
          )}
          <div className={styles["jar-exprience-profiles"]}>
            {experience.map((exp, index) => (
              <div key={index} className="d-flex align-items-center gap-2">
                {exp.empimage && (
                  <Image
                    height={60}
                    width={60}
                    src={exp.empimage}
                    alt={exp.workexp || "Profile Jaro Education"}
                    className="w-12 h-12 rounded-full"
                  />
                )}
                <div className={styles["jar-exprience-profiles__cnt"]}>
                  <p className="fs-12 text-gray-600">{exp.workexp}</p>
                  <p className="fs-12 text-gray-600">
                    {exp.expnumber}
                    {exp.expsuffix}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TabContent;
