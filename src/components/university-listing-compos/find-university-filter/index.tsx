import React from "react";
import { Container } from "react-bootstrap";
import styles from "./universityFilter.module.scss";
import { findUniversityProps } from "@/type/universitylisting";
import DropdownSearchCompo from "./dropdowns-search";
import UniversitiesKeyFutures from "./universities-key-futures";
// import useAnimateSections from "@/hooks/ScrollAnimate";
const FindUniversity: React.FC<{
  findUniversityData?: findUniversityProps;
}> = ({ findUniversityData }) => {
  // const animations = [
  //   {
  //     selector: ".",
  //     yOffset: 100,
  //     duration: 1.2,
  //     delay: 0.4,
  //   },
  // ];

  // useAnimateSections(animations);
  return (
    <section className="secPad">
      <div className={styles.findUniversity}>
        <Container>
          <div className={styles.findUniversity__wrapper}>
            <h3
              className={` text-center mb-4  ${styles.heading}`}
              dangerouslySetInnerHTML={{
                __html: `${findUniversityData?.heading}`,
              }}
            ></h3>
            <p
              className={` fs-24 text-white opacity-75 text-center ${styles.description}`}
            >
              {findUniversityData?.short_description}
            </p>
            <div className="">
              <DropdownSearchCompo
                courselist={findUniversityData?.specialization_cat as []}
                unversitieslist={findUniversityData?.university_cat as []}
              />
            </div>
          </div>
        </Container>
      </div>
      {findUniversityData?.universities && (
        <UniversitiesKeyFutures
          universitiesData={findUniversityData?.universities as []}
          // courses={findUniversityData?.universities[0].courses as []}
        />
      )}
    </section>
  );
};

export default FindUniversity;
