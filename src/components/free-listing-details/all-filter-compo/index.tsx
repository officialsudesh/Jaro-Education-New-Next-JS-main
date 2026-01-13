import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  //   Form,
  // Tabs,
  // Tab,
  DropdownButton,
  Dropdown,
  Card,
  Placeholder,
  Form,
} from "react-bootstrap";

import FiltersCheckBoxes from "../filterChecks/filtersCheckboxes";
import { useFreeCourseContext } from "@/store/free-course-listing-context";
import TrendingCard from "@/components/trendingcard";
import { Filters } from "@/type/freecourselisting";
import useAnimateSections from "@/hooks/ScrollAnimate";
const FreeAllFilter = () => {
  const animations = [
    {
      selector: ".jscards-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);
  // const [pageNum, setpageNum] = useState("1");
  const { filteredData, setFilters, filters, loading } = useFreeCourseContext();

  const handleToggleFilter = (category: keyof Filters, value: string) => {
    // setpageNum(value);
    setFilters((prevFilters) => {
      const currentValues = prevFilters[category] || [];

      return {
        ...prevFilters,
        [category]:
          category === "paged" || category === "sortOrder"
            ? [value]
            : Array.isArray(currentValues)
            ? currentValues.includes(value)
              ? currentValues.filter((item) => item !== value)
              : [...currentValues, value]
            : [value],
      };
    });
  };
  const [inputValue, setInputValue] = useState("");
  // console.log(inputValue, "filtersfilters", filters);

  useEffect(() => {
    const handler = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        search: [inputValue.trim()],
        paged: ["1"],
      }));
    }, 500);

    return () => clearTimeout(handler);
  }, [inputValue, setFilters]);

  return (
    <section className="secPad" id="scollTop-tabs">
      <Container>
        <Row className="flex-column-reverse flex-lg-row gy-4">
          <Col lg={3}>
            <FiltersCheckBoxes />
          </Col>
          <Col lg={9}>
            <div className="d-flex flex-column justify-content-between h-100">
              <div className="filtered-cards d-flex  justify-content-between">
                <div className="filter-card-tabs w-100">
                  {filteredData.data && (
                    <h5 className="fs-md-4 fs-24">
                      {filteredData.data.filtercards.heading}
                    </h5>
                  )}
                  {filteredData.data && (
                    <p className="fs-16 opacity-75 my-3">
                      {filteredData.data.filtercards.shortdescription}
                    </p>
                  )}
                  <div className="d-flex flex-wrap justify-content-between align-items-center mb-4  ">
                    <Form.Group className="input-search-free">
                      <Form.Control
                        type="text"
                        placeholder="Search Course "
                        className="py-2 px-4 rounded-pill"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                      />
                    </Form.Group>
                    <div className="sorting-dd position-static mt-4 mt-md-0">
                      <DropdownButton
                        id="dropdown-example2"
                        variant=""
                        title="Sort filters"
                        className="p-0 "
                        align="end"
                      >
                        <Dropdown.Item
                          onClick={() =>
                            handleToggleFilter("sortOrder", "Newest")
                          }
                        >
                          Newest
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() =>
                            handleToggleFilter("sortOrder", "Oldest")
                          }
                        >
                          Oldest
                        </Dropdown.Item>
                      </DropdownButton>
                    </div>
                  </div>

                  <Row className="gy-4 justify-content-md-start justify-content-center">
                    {loading ? (
                      <>
                        <Col
                          xl={4}
                          lg={6}
                          md={6}
                          className="ps-md-3 pe-md-0 jscards-element"
                        >
                          <Card style={{ width: "18rem" }}>
                            <Card.Body>
                              <Placeholder as={Card.Title} animation="glow">
                                <Placeholder xs={6} />
                              </Placeholder>
                              <Placeholder as={Card.Text} animation="glow">
                                <Placeholder xs={7} /> <Placeholder xs={4} />{" "}
                                <Placeholder xs={4} /> <Placeholder xs={6} />{" "}
                                <Placeholder xs={8} />
                              </Placeholder>
                              <Placeholder.Button variant="primary" xs={6} />
                            </Card.Body>
                          </Card>
                        </Col>
                        <Col
                          xl={4}
                          lg={6}
                          md={6}
                          className="ps-md-3 pe-md-0 jscards-element"
                        >
                          <Card style={{ width: "18rem" }}>
                            <Card.Body>
                              <Placeholder as={Card.Title} animation="glow">
                                <Placeholder xs={6} />
                              </Placeholder>
                              <Placeholder as={Card.Text} animation="glow">
                                <Placeholder xs={7} /> <Placeholder xs={4} />{" "}
                                <Placeholder xs={4} /> <Placeholder xs={6} />{" "}
                                <Placeholder xs={8} />
                              </Placeholder>
                              <Placeholder.Button variant="primary" xs={6} />
                            </Card.Body>
                          </Card>
                        </Col>
                      </>
                    ) : (
                      filteredData.data &&
                      filteredData.data.courses.map((itm, inx) => (
                        <>
                          <Col
                            xl={4}
                            lg={6}
                            md={6}
                            className="ps-md-3 pe-md-0 jscards-element"
                            key={inx}
                          >
                            <TrendingCard
                              admissionStatus={itm.admission_close_cat}
                              programmName={itm.post_title}
                              unviercityName={itm.content}
                              courses_duration_text={""}
                              duration_years={itm.duration_years}
                              application_text={""}
                              endDate={itm.end_date}
                              startDate={itm.start_date}
                              ctaLink={`free-online-courses/${itm.slug}`}
                              featureImg={itm.featured_image.url}
                            />
                          </Col>
                        </>
                      ))
                    )}
                    {/* {filteredData.data &&
                          filteredData.data.courses.map((itm, inx) => (
                            <>
                              <Col
                                xl={4}
                                lg={6}
                                md={6}
                                className="ps-md-3 pe-md-0 jscards-element"
                                key={inx}
                              >
                                <TrendingCard
                                  admissionStatus={itm.admission_close_cat}
                                  programmName={itm.post_title}
                                  unviercityName={itm.content}
                                  courses_duration_text={""}
                                  duration_years={itm.duration_years}
                                  application_text={""}
                                  endDate={itm.start_date}
                                  startDate={itm.start_date}
                                  ctaLink={itm.slug}
                                  featureImg={itm.featured_image.url}
                                />
                              </Col>
                            </>
                          ))} */}

                    {filteredData.data &&
                      filteredData.data.courses.length === 0 && (
                        <p>No Results</p>
                      )}
                  </Row>
                </div>
              </div>

              <div className="tabs-footer mt-4 d-md-flex d-block  text-md-start text-center align-items-center justify-content-between">
                {filteredData.data && (
                  <p className="fs-16">
                    Showing {filteredData.data.pagination.current_post_count}{" "}
                    out of {filteredData.data.pagination.total}
                  </p>
                )}
                {/* <div className="paginations d-flex align-items-center gap-2 justify-content-center mt-4 mt-md-0">
                  <span>{"<"}</span>
                  <span
                    className="active"
                    onClick={() => handleToggleFilter("paged", "1")}
                  >
                    1
                  </span>
                  <span onClick={() => handleToggleFilter("paged", "2")}>
                    2
                  </span>
                  <span>3</span>
                  <span>{">"}</span>
                </div> */}
                {/* <div className="paginations d-flex align-items-center gap-2 justify-content-center mt-4 mt-md-0">
                  <a
                    href="#scollTop-tabs"
                    onClick={() =>
                      handleToggleFilter(
                        "paged",
                        String(Math.max(1, Number(filters.paged) - 1))
                      )
                    }
                  >
                    <span> {"<"}</span>
                  </a>

                  {filteredData.data &&
                    Array.from(
                      { length: filteredData.data.pagination.total_pages },
                      (_, i) => (i + 1).toString()
                    ).map((page) => (
                      <a key={page} href="#scollTop-tabs">
                        <span
                          className={pageNum === page ? "active" : ""}
                          onClick={() => handleToggleFilter("paged", page)}
                        >
                          {page}
                        </span>
                      </a>
                    ))}
                  <a href="#scollTop-tabs">
                    <span
                      onClick={() =>
                        handleToggleFilter(
                          "paged",
                          String(Number(filters.paged) + 1)
                        )
                      }
                    >
                      {">"}
                    </span>
                  </a>
                </div> */}

                <div className="paginations d-flex align-items-center gap-2 justify-content-center mt-4 mt-md-0">
                  <a
                    href="#scollTop-tabs"
                    onClick={() =>
                      handleToggleFilter(
                        "paged",
                        String(Math.max(1, Number(filters.paged) - 1))
                      )
                    }
                  >
                    <span>{"<"}</span>
                  </a>

                  {filteredData.data &&
                    (() => {
                      const totalPages =
                        filteredData.data.pagination.total_pages;
                      const currentPage = Number(filters.paged);
                      const pagesToShow = [];

                      if (totalPages <= 5) {
                        // Show all pages if total pages are 5 or less
                        pagesToShow.push(
                          ...Array.from({ length: totalPages }, (_, i) => i + 1)
                        );
                      } else {
                        // Always include first page
                        pagesToShow.push(1);
                        if (currentPage > 1) {
                          pagesToShow.push("...");
                        }

                        // Add middle pages dynamically based on current page
                        const middlePages = [
                          currentPage - 1,
                          currentPage,
                          currentPage + 1,
                        ].filter((p) => p > 1 && p < totalPages);
                        pagesToShow.push(...middlePages);

                        if (currentPage < totalPages - 1) {
                          pagesToShow.push("...");
                        }
                        pagesToShow.push(totalPages);
                      }

                      return pagesToShow.map((page, index) =>
                        typeof page === "number" ? (
                          <a key={index} href="#scollTop-tabs">
                            <span
                              className={currentPage === page ? "active" : ""}
                              onClick={() =>
                                handleToggleFilter("paged", String(page))
                              }
                            >
                              {page}
                            </span>
                          </a>
                        ) : (
                          <span key={index} className="dots">
                            ...
                          </span>
                        )
                      );
                    })()}

                  <a href="#scollTop-tabs">
                    <span
                      onClick={() =>
                        handleToggleFilter(
                          "paged",
                          String(
                            Math.min(
                              filteredData.data.pagination.total_pages,
                              Number(filters.paged) + 1
                            )
                          )
                        )
                      }
                    >
                      {">"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default FreeAllFilter;
