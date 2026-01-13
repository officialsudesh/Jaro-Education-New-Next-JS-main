import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import {
  Container,
  Row,
  Col,
  //   Form,
  Tabs,
  Tab,
  DropdownButton,
  Dropdown,
  Card,
  Placeholder,
} from "react-bootstrap";

import FiltersCheckBoxes from "../filterChecks/filtersCheckboxes";
import { useCoursesUniversity } from "@/store/courses-universities-context";
import TrendingCard from "@/components/trendingcard";
import { Filters } from "@/type/allcourses";
import useAnimateSections from "@/hooks/ScrollAnimate";
import FilterCard from "../filterCard/filterCard";

const AllFilterCompo = () => {
  const animations = [
    {
      selector: ".jscards-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);
  const [sortValue, setsortValue] = useState("Newest");
  const { filteredData, setFilters, filters, loading } = useCoursesUniversity();

  const handleToggleFilter = (category: keyof Filters, value: string) => {
    setsortValue(category === "sortOrder" ? value : sortValue);
    setFilters((prevFilters) => {
      const currentValues = prevFilters[category] || [];
      return {
        ...prevFilters,
        paged: ["1"],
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
  const allFiltersValues = Object.entries(filters)
    .filter(([key]) => !["paged", "sortOrder", "posttype"].includes(key))
    .flatMap(([key, values]) =>
      values.map((value: string) => ({ category: key, value }))
    );

  const handleClearAll = () => {
    setFilters({
      specialization: [],
      university: [],
      programType: [],
      duration: [],
      admission: [],
      skills: [],
      sortOrder: ["Newest"],
      paged: ["1"],
      posttype: ["courses"],
    });
  };

  const tabsNameArr = filteredData.data && filteredData.data.tabnamesarray;

  const handleClicktab = (e: string | null) => {
    if (!e) return;

    setFilters({
      specialization: [],
      university: [],
      programType: [],
      duration: [],
      admission: [],
      skills: [],
      sortOrder: ["Newest"],
      paged: ["1"],
      posttype: [e],
    });
  };
  // console.log(tabsNameArr, filters, filteredData, "filteredData.data");
  return (
    <section className="secPad" id="scollTop-tabs">
      <Container>
        <Row className="flex-column-reverse flex-lg-row gy-4">
          <Col lg={3}>
            <FiltersCheckBoxes />
          </Col>
          <Col lg={9}>
            <div className="d-flex flex-column justify-content-between h-100">
              {allFiltersValues.length > 0 && (
                <div className="results-tags d-flex align-items-center gap-3 mb-2 flex-wrap">
                  <h5 className="fw-bold">Results for</h5>
                  {allFiltersValues.map((item, index) => (
                    <div
                      className="d-flex gap-2 pointer tags-chip align-items-center"
                      key={index}
                      onClick={() =>
                        handleToggleFilter(item.category, item.value)
                      }
                    >
                      <span
                        className="fs-16 clrgry"
                        dangerouslySetInnerHTML={{ __html: `${item.value}` }}
                      ></span>
                      <RxCross2 />
                    </div>
                  ))}

                  <div
                    className="fs-14 border-bottom clrgry fw-medium pointer"
                    onClick={() => handleClearAll()}
                  >
                    Clear All
                  </div>
                </div>
              )}
              <div className="d-flex flex-column justify-content-between h-100">
                <div className="filtered-cards d-flex  justify-content-between">
                  <div className="filter-card-tabs w-100">
                    {tabsNameArr && (
                      <Tabs
                        defaultActiveKey={`${filters.posttype}`}
                        id="justify-tab-example"
                        className="mb-3 w-100 border-0"
                        onSelect={handleClicktab}
                      >
                        {tabsNameArr &&
                          tabsNameArr.map((i, j) => (
                            <Tab
                              key={j}
                              eventKey={i.slug}
                              title={i.tabname}
                              className="w-100  border-0 mt-4"
                            >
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
                                          <Placeholder
                                            as={Card.Title}
                                            animation="glow"
                                          >
                                            <Placeholder xs={6} />
                                          </Placeholder>
                                          <Placeholder
                                            as={Card.Text}
                                            animation="glow"
                                          >
                                            <Placeholder xs={7} />{" "}
                                            <Placeholder xs={4} />{" "}
                                            <Placeholder xs={4} />{" "}
                                            <Placeholder xs={6} />{" "}
                                            <Placeholder xs={8} />
                                          </Placeholder>
                                          <Placeholder.Button
                                            variant="primary"
                                            xs={6}
                                          />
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
                                          <Placeholder
                                            as={Card.Title}
                                            animation="glow"
                                          >
                                            <Placeholder xs={6} />
                                          </Placeholder>
                                          <Placeholder
                                            as={Card.Text}
                                            animation="glow"
                                          >
                                            <Placeholder xs={7} />{" "}
                                            <Placeholder xs={4} />{" "}
                                            <Placeholder xs={4} />{" "}
                                            <Placeholder xs={6} />{" "}
                                            <Placeholder xs={8} />
                                          </Placeholder>
                                          <Placeholder.Button
                                            variant="primary"
                                            xs={6}
                                          />
                                        </Card.Body>
                                      </Card>
                                    </Col>
                                  </>
                                ) : (
                                  filteredData.data &&
                                  (
                                    filteredData.data.bootcamp ||
                                    filteredData.data.courses ||
                                    filteredData.data.news ||
                                    filteredData.data.post ||
                                    filteredData.data.free_courses
                                  ).map((itm, inx) => (
                                    <>
                                      <Col
                                        xl={4}
                                        lg={6}
                                        md={6}
                                        className="ps-md-3 pe-md-0 jscards-element"
                                        key={inx}
                                      >
                                        {i.slug === "courses" ? (
                                          <TrendingCard
                                            admissionStatus={
                                              itm.admission_close_cat
                                            }
                                            programmName={itm.post_title}
                                            unviercityName={itm.content}
                                            courses_duration_text={""}
                                            duration_years={itm.duration_years}
                                            application_text={""}
                                            endDate={itm.end_date}
                                            startDate={itm.start_date}
                                            ctaLink={itm.slug}
                                            featureImg={itm.featured_image.url}
                                          />
                                        ) : (
                                          <FilterCard
                                            cardThumbImg={
                                              itm.featured_image.url
                                            }
                                            course_date={itm.duration_years}
                                            title={itm.post_title}
                                            duration_date={itm.bootcamp_start}
                                            publish_date={itm.date_published}
                                            duration_time={itm.bootcamp_timing}
                                            level={itm.level_type}
                                            body_logo={itm.newsicon}
                                            stud_enrolled={itm.enrolled_count}
                                            read_time={itm.reading_time}
                                            regcta_text={
                                              ["post", "blog", "blogs"].includes(itm.posttype?.toLowerCase())
                                                ? "Read Blog"
                                                : itm.posttype?.toLowerCase() === "news"
                                                ? "Read Article"
                                                : "Register Now"
                                            }                                                                                                                               
                                            // regcta_text={
                                            //   itm.posttype === "post"
                                            //     ? "Read More"
                                            //     : itm.posttype === "News"
                                            //     ? "Read Article"
                                            //     : "Register Now"
                                            // }
                                            regcta_url={
                                              itm.posttype === "Blog"
                                                ? `blog/${itm.slug}`
                                                : itm.posttype ===
                                                  "free-courses"
                                                ? `free-online-courses/${itm.slug}`
                                                : `${itm.slug}`
                                            }
                                            body_label={
                                              itm.managementtag || itm.posttype
                                            }
                                          />
                                        )}
                                      </Col>
                                    </>
                                  ))
                                )}
                                {filteredData?.data &&
                                  !filteredData.data.bootcamp?.length &&
                                  !filteredData.data.courses?.length &&
                                  !filteredData.data.news?.length &&
                                  !filteredData.data.post?.length &&
                                  !filteredData.data.free_courses?.length && (
                                    <p>No Results</p>
                                  )}
                              </Row>
                            </Tab>
                          ))}
                      </Tabs>
                    )}
                    <div className="sorting-dd">
                      <DropdownButton
                        id="dropdown-example2"
                        variant=""
                        title={`${sortValue}`}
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
                </div>

                <div className="tabs-footer mt-4 d-md-flex d-block text-md-start text-center align-items-center justify-content-between">
                  {filteredData.data && (
                    <p className="fs-16">
                      Showing {filteredData.data.pagination.current_post_count}{" "}
                      out of {filteredData.data.pagination.total}
                    </p>
                  )}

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
                            ...Array.from(
                              { length: totalPages },
                              (_, i) => i + 1
                            )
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
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AllFilterCompo;
