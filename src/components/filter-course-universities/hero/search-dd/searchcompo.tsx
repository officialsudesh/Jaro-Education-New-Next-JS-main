import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import CustomDropdown from "./searchdropdown";
import styles from "../hero.module.scss";
import Image from "next/image";
import searchicon from "../../../../../public/svgs/searchSVG.svg";
import closeIcon from "../../../../../public/svgs/close-icon.svg";
import { SearchDDCompoProps } from "@/type/interface";
// import Link from "next/link";
import { useCoursesUniversity } from "@/store/courses-universities-context";
import useIsDesktop from "@/hooks/useIsDesktop";
// import useAllCoursesUniversityFilter from "@/hooks/allcoursesUniversitiesFilter";

const SearchDDCompo = ({
  closePopup,
  unviersities,
  courses,
}: SearchDDCompoProps) => {
  const isDesktop = useIsDesktop();
  const [selectedValue1, setSelectedValue1] = useState<string>("Select Domain");
  const [selectedValue2, setSelectedValue2] =
    useState<string>("Select University");

  const handleSelectCourse = (value: string) => {
    setSelectedValue1(value);
  };

  const handleSelectUniversity = (value: string) => {
    setSelectedValue2(value);
  };

  // Clear all handler
  const handleClearAll = () => {
    setSelectedValue1("Select Domain");
    setSelectedValue2("Select University");
    setFilters((prevFilters) => ({
      ...prevFilters,
      specialization: [],
      university: [],
    }));
    closePopup();
  };

  const { filters, setFilters } = useCoursesUniversity();

  const handleSeletedSearch = () => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      specialization:
        selectedValue1 === "Select Domain" ? [] : [selectedValue1],
      university:
        selectedValue2 === "Select University" ? [] : [selectedValue2],
    }));
    if (!isDesktop) {
      closePopup();
    }
    // console.log(filters, "filters serach22");
  };
  // useEffect(() => {
  //   setSelectedValue1(() =>
  //     filters.specialization[0] === undefined
  //       ? "Select University"
  //       : filters.university[0]
  //   );
  //   setSelectedValue2(() =>
  //     filters.university[0] === undefined
  //       ? "Select University"
  //       : filters.university[0]
  //   );
  // }, [selectedValue1, selectedValue2]);

  return (
    <>
      <div
        onClick={closePopup}
        className={`${styles.m_close_icon} d-md-none d-flex align-items-center justify-content-center`}
      >
        <Image
          src={closeIcon}
          alt="Close"
          height={18}
          width={18}
          className="blackfilter"
        />
      </div>
      <Row className={`${styles.m_pt} gap-3 gap-xl-0`}>
        <Col xl={6} className="d-flex flex-wrap align-items-center gap-3">
          <p className={`fs-16 ffp-fw-400 text-nowrap ${styles.text_24}`}>
            I am looking for
          </p>
          <CustomDropdown
            options={courses}
            placetext={`${filters.specialization[0]}`}
            selectedValue={`${
              filters.specialization.length === 0
                ? selectedValue1
                : filters.specialization[0]
            }`}
            onSelect={handleSelectCourse}
          />
        </Col>

        <Col xl={6} className="d-flex flex-wrap align-items-center gap-3">
          <p className="fs-16 ffp-fw-400 text-nowrap">from</p>
          <CustomDropdown
            options={unviersities}
            placetext={`${filters.university[0]}`}
            selectedValue={`${
              filters.university.length === 0
                ? selectedValue2
                : filters.university[0]
            }`}
            onSelect={handleSelectUniversity}
          />
          <div className={`${styles.search_clear}`}>
            {/* Clear All Button */}
            <p
              onClick={handleClearAll}
              className="fs-16 d-md-none d-block text-decoration-underline fw-bold cursor-pointer"
            >
              clear all
            </p>
            <div
              className={`d-flex align-items-center justify-content-center ${styles.s_arw}`}
              onClick={handleSeletedSearch}
            >
              <Image
                src={searchicon}
                alt="Search"
                height={24}
                width={24}
                className="img-fluid w-100"
              />
              <span className="d-md-none d-inline-block fs-14">Search</span>
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default SearchDDCompo;
