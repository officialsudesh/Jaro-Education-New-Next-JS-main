import React, {useEffect, useState} from "react";
import Image from "next/image";
import {Button, Col, Container, Form, Row} from "react-bootstrap";
import Link from "next/link";
import {FinderStepFormProps} from "@/type/finderinterface";
import MetaSeo from "@/layout/metaSeo";
import {useUFContext} from "@/store/university-finder-context";
import styles from "./finder.module.scss";

const FinderStepForm = () => {
  const [data, setData] = useState<FinderStepFormProps>();
  useEffect(() => {
    async function fetchData() {
      try {
        const showData = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_API_URL}university-finder`,
          {
            method: "POST",
          }
        );
        const finderData = await showData.json();
        setData(finderData);
        return {
          props: {finderData, fallback: false},
        };
      } catch (error) {
        return {props: {error: error}};
      }
    }
    fetchData();
  }, []);
  console.log(data, "finderData");

  const [step, setStep] = useState(1);
  const [subStep, setSubStep] = useState(1);
  const [isNextEnabled, setIsNextEnabled] = useState(false);
  const [selectedValues, setSelectedValues] = useState({});

  const getTotalSubSteps = (stepNumber: number) => {
    if (stepNumber === 2) return 2;
    if (stepNumber === 3) return 2;
    return 1;
  };

  // const getTotalSubSteps = (stepNumber: number) => {
  //     return Math.ceil(stepNumber / 2) + 1;
  // };

  const nextSubStep = () => {
    const currentTotalSubSteps = getTotalSubSteps(step);
    if (subStep < currentTotalSubSteps) {
      setSubStep(subStep + 1);
    } else {
      setStep(step + 1);
      setSubStep(1);
    }
    setIsNextEnabled(false);
  };

  const prevSubStep = () => {
    if (subStep > 1) {
      setSubStep(subStep - 1);
    } else {
      setStep(step - 1);
      setSubStep(getTotalSubSteps(step - 1));
    }
    setIsNextEnabled(true);
  };

  const {setFilters, filters} = useUFContext();
  console.log(filters, "Assess your preferncesAssess your prefernces");
  useEffect(() => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      ...selectedValues,
    }));
  }, [selectedValues, setFilters]);
  const handleOptionChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const {name, value} = e.target;
    setSelectedValues((prev: Record<string, string[] | string>) => ({
      ...prev,
      [name]: name === "skills" ? [...(prev[name] || []), value] : [value],
    }));

    const radios = document.querySelectorAll('input[type="radio"]:checked');
    const checkboxes = document.querySelectorAll(
      'input[type="checkbox"]:checked'
    );
    const dropdown = document.querySelector("select");
    const dropdownValue = dropdown ? dropdown.value : "";

    if (radios.length > 0 || checkboxes.length > 0 || dropdownValue) {
      setIsNextEnabled(true);
    } else {
      setIsNextEnabled(false);
    }
  };
  console.log("::", selectedValues, "handleOptionChange");
  // setFilters(
  //     {
  //         skills: [],
  //         program: [],
  //         placement: [],
  //         specialization: [],
  //         certification: []
  //     }
  // )
  // const [name, setName] =
  //     useState(
  //         ""
  //     );
  // console.log(name, 'name')
  // console.log(data?.data.findcourses[1].answer, "findcourse")
  const [fullUrl, setFullUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setFullUrl(window.location.href);
    }
  }, []);
  return (
    <MetaSeo
      title={"JE | University Finder"}
      description={
        "JE | Jaro Education Online University Finder get your best fit"
      }
      keywords={
        "JE | Jaro Education Online University Finder get your best fit"
      }
      conicalUrl={fullUrl}
      schemaData={"Jaro Education Online University Finder get your best fit"}>
      <section className={`${styles.university_finder} position-relative`}>
        <Container className="tertiary-container">
          <Row>
            <Col md={9}>
              <div className={styles.stepper_wrapper}>
                {step === 1 && (
                  <div className={styles.stepper_card}>
                    {data && (
                      <h4
                        dangerouslySetInnerHTML={{
                          __html: `${data.data.findcourses[0].question}`,
                        }}></h4>
                    )}
                    {data && (
                      <div
                        dangerouslySetInnerHTML={{
                          __html: `${data.data.findcourses[0].content}`,
                        }}></div>
                    )}
                    <div className={styles.get_started}>
                      {data && (
                        <p
                          dangerouslySetInnerHTML={{
                            __html: `${data.data.findcourses[0].tips}`,
                          }}></p>
                      )}
                      <Button
                        type="button"
                        variant=""
                        className="btnView"
                        onClick={() => {
                          setStep(2);
                          setSubStep(1);
                        }}>
                        Get Started
                      </Button>
                    </div>
                  </div>
                )}

                {step >= 2 && (
                  <div className={styles.step_list_items}>
                    <ul className={styles.step_form_level}>
                      {data?.data &&
                        data.data.tabname.tabs_category.map((items, index) => (
                          <li
                            key={index}
                            className={
                              step >= index + 2 ? styles.active_goals : ""
                            }>
                            {items.name}
                          </li>
                        ))}
                    </ul>
                    <p className="fs-12">{step - 1} of 3</p>

                    {step === 2 && (
                      <div className={styles.stepper_form_card}>
                        {data?.data?.findcourses
                          ?.slice(1, data?.data?.findcourses.length)
                          .map(
                            (items, index) =>
                              subStep === index + 1 && (
                                <div key={index}>
                                  <h4
                                    dangerouslySetInnerHTML={{
                                      __html: items.question,
                                    }}></h4>
                                  {items.tabname === "Define your goals" && (
                                    <div className={styles.career_enrolling}>
                                      <ul className={styles.step_radio}>
                                        {items.answer.answer_value.map(
                                          (answerItem, idx) => (
                                            <li key={idx}>
                                              <input
                                                type="radio"
                                                id={`radiobutton-${idx}`}
                                                value={answerItem.slug}
                                                name={`${items.catselected}`}
                                                onChange={(e) => {
                                                  // setName(e.target.value);
                                                  handleOptionChange(e);
                                                }}
                                              />
                                              <label
                                                htmlFor={`radiobutton-${idx}`}>
                                                {answerItem.name}
                                              </label>
                                            </li>
                                          )
                                        )}
                                      </ul>
                                    </div>
                                  )}
                                  <div className={styles.get_started}>
                                    <p
                                      dangerouslySetInnerHTML={{
                                        __html: items.tips,
                                      }}></p>
                                    <div className="d-flex">
                                      {index > 0 && (
                                        <Button
                                          variant=""
                                          type="button"
                                          className="btnwhite me-4"
                                          onClick={prevSubStep}>
                                          Previous
                                        </Button>
                                      )}
                                      <Button
                                        variant=""
                                        type="button"
                                        className="btnView"
                                        onClick={nextSubStep}
                                        disabled={!isNextEnabled}>
                                        Next
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              )
                          )}
                      </div>
                    )}

                    {step === 3 && (
                      <div className={styles.stepper_form_card}>
                        {data?.data?.findcourses
                          ?.filter(
                            (items) =>
                              items.tabname === "Assess your prefernces"
                          )
                          .map(
                            (items, index) =>
                              subStep === index + 1 && (
                                <div key={index}>
                                  {index === 0 && (
                                    <>
                                      <h4
                                        dangerouslySetInnerHTML={{
                                          __html: items.question,
                                        }}></h4>
                                      <div
                                        className={`${
                                          styles.career_enrolling
                                        } ${index === 0 ? "mb-0" : ""}`}>
                                        <ul className={styles.step_checkbox}>
                                          {items.answer.answer_value.map(
                                            (answerItem, id) => (
                                              <li key={id}>
                                                <input
                                                  type="checkbox"
                                                  id={`checkbox-${index}-${id}`}
                                                  value={`${answerItem.slug}`}
                                                  name={`${items.catselected}`}
                                                  // checked={false}
                                                  onChange={(e) => {
                                                    // setName(e.target.value);
                                                    handleOptionChange(e);
                                                  }}
                                                />
                                                <label
                                                  htmlFor={`checkbox-${index}-${id}`}
                                                  dangerouslySetInnerHTML={{
                                                    __html: answerItem.name,
                                                  }}></label>
                                              </li>
                                            )
                                          )}
                                        </ul>
                                      </div>

                                      <div className={styles.select_domain}>
                                        <h6
                                          dangerouslySetInnerHTML={{
                                            __html:
                                              data.data.findcourses[4].question,
                                          }}></h6>
                                        <Form.Select
                                          className={`ms-lg-3 ms-0 ${styles.select_category}`}
                                          aria-label="Default select example"
                                          defaultValue=""
                                          onChange={handleOptionChange}
                                          name={"skills"}>
                                          <option value="" disabled hidden>
                                            Select a category
                                          </option>
                                          {data.data.findcourses[4].answer.answer_value.map(
                                            (option, id) => (
                                              <option
                                                key={id}
                                                value={option.slug}>
                                                {option.name}
                                              </option>
                                            )
                                          )}
                                        </Form.Select>
                                      </div>
                                    </>
                                  )}

                                  {/* 
                                                                {index === 0 && (
                                                               
                                                                )} */}

                                  {index === 1 &&
                                    (() => {
                                      const secondQuestion =
                                        data.data.findcourses.find(
                                          (q) =>
                                            q.question ===
                                            "How soon do you need to complete your degree or certification?"
                                        );

                                      return secondQuestion ? (
                                        <div>
                                          <h4
                                            dangerouslySetInnerHTML={{
                                              __html: secondQuestion.question,
                                            }}></h4>
                                          <div
                                            className={styles.career_enrolling}>
                                            <ul className={styles.step_radio}>
                                              {secondQuestion.answer.answer_value.map(
                                                (answerItem, idx) => (
                                                  <li key={idx}>
                                                    <input
                                                      type="radio"
                                                      id={`radiobutton-${idx}`}
                                                      name={`${"certification"}`}
                                                      value={answerItem.slug}
                                                      onChange={(e) => {
                                                        // setName(e.target.value);
                                                        handleOptionChange(e);
                                                      }}
                                                    />
                                                    <label
                                                      htmlFor={`radiobutton-${idx}`}>
                                                      {answerItem.name}
                                                    </label>
                                                  </li>
                                                )
                                              )}
                                            </ul>
                                          </div>
                                        </div>
                                      ) : null;
                                    })()}

                                  <div className={styles.get_started}>
                                    <p
                                      dangerouslySetInnerHTML={{
                                        __html: items.tips,
                                      }}></p>
                                    <div className="d-flex">
                                      {
                                        <Button
                                          variant=""
                                          type="button"
                                          className="btnwhite me-4"
                                          onClick={prevSubStep}>
                                          Previous
                                        </Button>
                                      }
                                      <Button
                                        variant=""
                                        type="button"
                                        className="btnView"
                                        onClick={nextSubStep}
                                        disabled={!isNextEnabled}>
                                        Next
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              )
                          )}
                      </div>
                    )}

                    {step === 4 && (
                      <div className={styles.stepper_form_card}>
                        {data?.data?.findcourses
                          ?.filter(
                            (items) =>
                              items.tabname === "Fine tune your options"
                          )
                          .map((items, index) => (
                            <div key={index}>
                              <h4>
                                Are job placement rates important in your
                                decision?
                              </h4>
                              <ul className={styles.placement_rates}>
                                {items.answer.answer_value.map(
                                  (findItem, idx) => (
                                    <li key={idx}>
                                      <input
                                        type="radio"
                                        id={`radiobutton-${idx}`}
                                        name={`${items.catselected}`}
                                        onChange={handleOptionChange}
                                        value={`${findItem.slug}`}
                                      />
                                      <label htmlFor={`radiobutton-${idx}`}>
                                        {findItem.name}
                                      </label>
                                    </li>
                                  )
                                )}
                              </ul>
                              <div className={styles.get_started}>
                                <p
                                  dangerouslySetInnerHTML={{
                                    __html: items.tips,
                                  }}></p>
                                <div className="d-flex">
                                  {
                                    <Button
                                      variant=""
                                      type="button"
                                      className="btnwhite text-center h-auto me-4"
                                      onClick={prevSubStep}>
                                      Previous
                                    </Button>
                                  }
                                  <Link
                                    href={"/university-finder/results"}
                                    className="btnView text-center h-auto">
                                    Check Results
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}

                    {/* step ends here */}
                  </div>
                )}
              </div>
            </Col>
            <Col md={3}>
              {data?.data.featured_image && (
                <Image
                  className={`${styles.finder_icon} w-100`}
                  width={300}
                  height={650}
                  src={data.data.featured_image}
                  alt="Jaro Education"
                />
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </MetaSeo>
  );
};

export default FinderStepForm;
