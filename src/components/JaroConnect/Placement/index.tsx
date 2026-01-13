import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Image from "next/image";
import styles from "./placement.module.scss";
import { PlacementsProps, Job } from "@/type/jaro-connect";
import Link from "next/link";

const Placements: React.FC<PlacementsProps> = ({
  filter_list,
  job_listing,
}) => {
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [selectedDepartment, setSelectedDepartment] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredJobs, setFilteredJobs] = useState<Job[]>(job_listing);
  //   const [selectedExperience, setSelectedExperience] = useState<string>("");

  const handleSearch = () => {
    const results = job_listing.filter((job) => {
      return (
        (!selectedLocation || job.location === selectedLocation) &&
        (!selectedDepartment || job.department.includes(selectedDepartment)) &&
        (!searchTerm ||
          job.title.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    });
    setFilteredJobs(results);
  };

  return (
    <section className="pb-md-5 pt-md-0 pt-5 pb-3">
      <Container>
        <h2 className="mb-4 raleway-ff jar-font-sbold text-center text-md-start ft_64">
          Placement
        </h2>

        <div className={`${styles["jar-placement-seach"]} mb-5`}>
          {/* Filters Section */}
          <Row className="g-2 g-md-3 px-4 px-md-0">
            <Col md={4}>
              <Form.Control
                type="text"
                placeholder="Search jobs..."
                value={searchTerm}
                className={`${styles["jaro-select-overide"]} jar-radius-32`}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Col>
            <Col md={3}>
              <Form.Select
                value={selectedLocation}
                className={`${styles["jaro-select-overide"]} jar-radius-32`}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                <option value="">All Locations</option>
                {filter_list.location_cat.map((location, index) => (
                  <option key={index} value={location}>
                    {location}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Select
                value={selectedDepartment}
                className={`${styles["jaro-select-overide"]} jar-radius-32`}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                <option value="">All Departments</option>
                {filter_list.department_cat.map((dept, index) => (
                  <option key={index} value={dept}>
                    {dept}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={2}>
              <Button
                className={`${styles["jar-search-btn"]} btnView mt-1`}
                variant=""
                onClick={handleSearch}
              >
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.5 10C4.5 6.96243 6.96243 4.5 10 4.5C13.0376 4.5 15.5 6.96243 15.5 10C15.5 13.0376 13.0376 15.5 10 15.5C6.96243 15.5 4.5 13.0376 4.5 10ZM10 3C6.13401 3 3 6.13401 3 10C3 13.866 6.13401 17 10 17C11.6628 17 13.1902 16.4202 14.3911 15.4518L19.7197 20.7803C20.0126 21.0732 20.4874 21.0732 20.7803 20.7803C21.0732 20.4874 21.0732 20.0126 20.7803 19.7197L15.4518 14.3911C16.4202 13.1902 17 11.6628 17 10C17 6.13401 13.866 3 10 3Z"
                    fill="#ffffff"
                  />
                </svg>
                Search result
              </Button>
            </Col>
          </Row>
        </div>

        {/* Job Cards  */}
        <Row className="gy-2 g-md-3">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, index) => (
              <Col md={3} key={index}>
                <div className={styles["jar-placement-card"]}>
                  <div className={styles["jar-placement-card__head"]}>
                    <Image
                      className='companyLogoIcons'
                      src={job.logo}
                      alt={job.title}
                      width={33}
                      height={24}
                    />
                    <Link
                      className={`btn btnView ${styles["jar-placement-card__applyLink"]} `}
                      href={"/"}
                    >
                      Apply
                    </Link>
                  </div>
                  <div className={styles["jar-placement-card__body"]}>
                    <div className="fs-14">{job.tag}</div>
                    <h4
                      className={`fs-24 raleway-ff ${styles["jar-placement-card-title"]}`}
                    >
                      {job.title}
                    </h4>
                    <div className={`${styles["jar-cardtag-group"]} mt-2`}>
                      {Array.isArray(job.department)
                        ? (job.department as string[]).map((dept, index) => (
                            <span key={index} className={styles["jar-deptag"]}>
                              {dept}
                            </span>
                          ))
                        : (job.department as string)
                            .split(",")
                            .map((dept, index) => (
                              <span
                                key={index}
                                className={styles["jar-deptag"]}
                              >
                                {dept.trim()}
                              </span>
                            ))}
                    </div>
                  </div>
                  <div className={styles["jar-placement-card__footer"]}>
                    <div
                      className={`${styles["jar-placement-card__footer-item"]}`}
                    >
                      <span className="fs-14">Salary:</span>
                      <strong className="fs-14 poppins-600">
                        {job.salary}
                      </strong>
                    </div>
                    <div
                      className={`${styles["jar-placement-card__footer-item"]}`}
                    >
                      <span className="fs-14">Location:</span>
                      <strong className="fs-14 poppins-600">
                        {job.location}
                      </strong>
                    </div>
                    <div
                      className={`${styles["jar-placement-card__footer-item"]}`}
                    >
                      <span className="fs-14">Experience:</span>
                      <strong className="fs-14 poppins-600">
                        {job.experience}
                      </strong>
                    </div>
                  </div>
                </div>
              </Col>
            ))
          ) : (
            <p className="text-center">
              No jobs available for selected filters.
            </p>
          )}
        </Row>
      </Container>
    </section>
  );
};

export default Placements;
