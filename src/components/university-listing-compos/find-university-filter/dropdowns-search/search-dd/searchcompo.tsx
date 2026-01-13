import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import CustomDropdown from "./searchdropdown";
import styles from "../searchdd.module.scss";
import Image from "next/image";
import searchicon from "../../../../../../public/svgs/searchSVG.svg";
import closeIcon from "../../../../../../public/svgs/close-icon.svg";
import { SearchDDCompoProps } from "@/type/universitylisting";
import { useUniversityListingFilter } from "@/store/university-listing-context";
import useIsDesktop from "@/hooks/useIsDesktop";

// import { useCoursesUniversity } from "@/store/courses-universities-context";

const SearchDDCompo = ({
  closePopup,
  unviersities,
  courses,
}: SearchDDCompoProps) => {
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
    closePopup();
    setSelectedValue1("Select Domain");
    setSelectedValue2("Select University");
  };

  const isDesktop = useIsDesktop();
  const { setulFilters } = useUniversityListingFilter();
  const handleULFilter = () => {
    setulFilters((prevFilters) => ({
      ...prevFilters,
      specialization:
        selectedValue1 === "Select Domain" ? [] : [selectedValue1],
      university:
        selectedValue2 === "Select University" ? [] : [selectedValue2],
    }));
    if (!isDesktop) {
      closePopup();
    }
  };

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
        <Col
          lg={6}
          className="d-flex flex-md-nowrap flex-wrap align-items-center gap-3"
        >
          <p className={`fs-16 poppins-500 text-nowrap ${styles.text_24}`}>
            Search University
          </p>

          <CustomDropdown
            options={unviersities as []}
            placetext={"Select University"}
            selectedValue={selectedValue2}
            onSelect={handleSelectUniversity}
          />
        </Col>

        <Col
          lg={6}
          className="d-flex flex-md-nowrap flex-wrap align-items-center gap-3"
        >
          <p className="fs-16 poppins-500 text-nowrap">Courses</p>
          <CustomDropdown
            options={courses as []}
            placetext={"Select Domain"}
            selectedValue={selectedValue1}
            onSelect={handleSelectCourse}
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
              onClick={handleULFilter}
              // onClick={handleSeletedSearch}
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
