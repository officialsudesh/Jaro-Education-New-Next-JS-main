import React, {useState, useEffect, useCallback} from "react";
import {Formik, Form, Field, ErrorMessage} from "formik";
import * as Yup from "yup";
import CalculatingResults from "./calculating-results";
// import OTPForm from "./otpInputs";
import logoImg from "../../../public/svgs/Logo (4).svg";
import Image from "next/image";
import styles from "./blueCard.module.scss";
import {Row, Col} from "react-bootstrap";
import ProgressBlueCard from "./progress-blue-card";
import OTPsuccessScreen from "./otp-seccess-screen";
// import Otp from "../lead-gen/otp";
import {useRouter} from "next/router";
import Otp from "../lead-gen/otp";

interface formQuetions {
  data: {
    tabname: {tabs_category: ansArr[]};
    featured_image: string;
    loading: {
      heading: string;
      list: listArr[];
      subtext: string;
    };
    reports: reportsArr[];
    sidebar: {
      users: string;
      heading: string;
      subtext: string;
      tips: tipsArr[];
    };
  };
}

interface reportsArr {
  dropdown: {
    heading: string;
    subtext: string;
    dropdown_value: ansArr[];
    API_key: string;
    inputtype: string;
  };
  tabname: string;
  inputtype: string;
  question: string;
  post_slug: string;
  content: string;
  API_key: string;
  placeholder: string;
  answer: {
    answer_value: ansArr[];
  };
}

interface ansArr {
  name: string;
  slug: string;
}
interface listArr {
  item: string;
}

interface tipsArr {
  item: string;
}
interface otpResponseProps {
  status: string;
}

const MultiStepForm: React.FC<{data: formQuetions}> = ({data}) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;
  const validationSchemas = data.data.reports.map((question) => {
    const schema: Record<string, Yup.AnySchema> = {};
    if (
      question.inputtype === "Text" ||
      question.inputtype === "Email" ||
      question.inputtype === "Phone"
    ) {
      schema[question.API_key] = Yup.string().required(
        "This field is required"
      );
    }
    if (question.inputtype === "Email") {
      schema[question.API_key] = Yup.string()
        .email("Invalid email format")
        .matches(emailPattern, "Invalid email format");
    }
    if (question.inputtype === "Single select") {
      schema[question.API_key] = Yup.string().required(
        "Please select an option"
      );
    }
    if (question.inputtype === "Multi select") {
      schema[question.API_key] = Yup.array()
        .min(1, "Please select at least one option")
        .required("Selection is required");
    }

    return Yup.object().shape(schema);
  });
  const router = useRouter();

  const reportsLength = data.data.reports.length;
  const totalSteps = data.data.reports.length;

  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [otpScreen, setOtpScreen] = useState(false);
  const [otpStausData, setotpStausData] = useState<otpResponseProps>();
  const [otpSubmitting, setotpSubmitting] = useState(false);
  const [otpVerified, setOtpVerifiedStaus] = useState(false);
  const [otpDone, setOtpDone] = useState(false);

  console.log(otpStausData, "otpStausData");
  const handleSubmit = useCallback(
    async (values: Record<string, string | string[]>) => {
      setOtpScreen(true);
      setotpSubmitting(true);
      console.log("repeted render");
      try {
        const response = await fetch(
          `/api/submit-roi`,
          // `${process.env.NEXT_PUBLIC_BASE_API_URL}submit`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          }
        );
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.status) {
          setotpStausData(data);
          setOtpScreen(true);
          setotpSubmitting(false);
          // setStep(step =>step + 1);
          router.push("/thank-you");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        // alert("Failed to submit the form. Please try again.");
      }
    },
    []
  );
  const initialValues = data.data.reports.reduce((acc, curr) => {
    if (curr.API_key === "dropdown") {
      acc[curr.API_key] = [];
    } else {
      acc[curr.API_key] = "";
    }
    return acc;
  }, {} as Record<string, string | string[]>);

  useEffect(() => {
    if (step === totalSteps - 3) {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 4500);
    }
  }, [step]);

  // const handleOtpVerification = () => {
  //   setOtpVerifiedStaus(true);
  //   setStep(totalSteps);
  // };
  const isPhoneStep =
    data?.data?.reports?.[step]?.inputtype?.toLowerCase() === "phone";

  useEffect(() => {
    if (!isPhoneStep) {
      // setOtpDone(false);
      setShowOTP(false); // hide OTP box
      setOtpDone(false); // reset OTP verification
      // setsuccededform(false); // reset form state if needed
    } else {
      // Optionally, if phone number is missing, don't show OTP box
      // if (!/^\d{10}$/.test(values.phone)) {
      setShowOTP(false);
      // }
    }
  }, [step]);

  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [succededform, setsuccededform] = useState(false);
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const sendOTP = async (phone: string) => {
    setOtpDone(true);
    try {
      setShowOTP(false);
      setsuccededform(false);
      const response = await fetch(`/api/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: phone,
        }),
      });
      if (response.ok) {
        // alert('OTP sent successfully!');
        setShowOTP(true);
        setOtpDone(false);
      } else {
        // alert("Failed to send OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  console.log(otpDone, "otpDoneotpDoneotpDoneotpDone");
  return (
    <>
      <Row className="flex-column-reverse flex-lg-row ">
        <Col lg={8}>
          <div className={styles.roiForm}>
            {otpVerified ? (
              <OTPsuccessScreen />
            ) : (
              <>
                {" "}
                {!isLoading && (
                  <div className={styles.formheader}>
                    <Image src={logoImg} alt="logo" width={180} height={32} />
                    <div className={styles.step_list_items}>
                      <ul className={styles.step_form_level}>
                        {data.data.tabname.tabs_category.map((t, index) => {
                          const currentTab = data.data.reports?.[step]?.tabname;
                          const isCompleted =
                            step >=
                            data.data.reports.findIndex(
                              (q) => q.tabname === t.name
                            );

                          return (
                            <li
                              key={index}
                              className={` 
          ${isCompleted ? styles.completedstep : ""} 
          ${currentTab === t.name ? styles.active_goals : ""}
        `}>
                              {t.name}
                            </li>
                          );
                        })}
                      </ul>

                      <p className="fs-12">
                        {step + 1} of {data.data.reports.length}
                      </p>
                    </div>
                  </div>
                )}
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchemas[step]}
                  validateOnMount
                  validateOnChange
                  onSubmit={(values) => {
                    if (step === totalSteps - 1) {
                      handleSubmit(values);
                    } else {
                      setStep(step + 1);
                    }
                  }}>
                  {({values, isValid, dirty, setFieldValue}) => (
                    <Form className={styles.formQ}>
                      {isLoading ? (
                        <CalculatingResults
                          heading={data.data.loading.heading}
                          subtext={data.data.loading.subtext}
                          list={data.data.loading.list}
                        />
                      ) : (
                        <>
                          <>
                            {data.data.reports[step].inputtype === "Text" ? (
                              <>
                                <div>
                                  <h3 className={styles.qheading}>
                                    {" "}
                                    {data.data.reports[step].question}
                                  </h3>
                                </div>
                                <div className={styles.career_enrolling}>
                                  <div className={styles.step_input}>
                                    <label className="mb-2">
                                      {data.data.reports[step].placeholder}
                                    </label>
                                    <Field
                                      type="text"
                                      name={data.data.reports[step].API_key}
                                      className={`form-control ${styles.step_input}`}
                                      placeholder={`Enter ${data.data.reports[step].placeholder}`}
                                      onInput={(
                                        e: React.FormEvent<HTMLInputElement>
                                      ) => {
                                        const target =
                                          e.target as HTMLInputElement;
                                        target.value = target.value
                                          .replace(/[^a-zA-Z\s]/g, "")
                                          .replace(/^\s+/, "");
                                      }}
                                    />
                                    <span className="err">
                                      <ErrorMessage
                                        name={
                                          data.data.reports[step].API_key
                                        }></ErrorMessage>
                                    </span>
                                  </div>
                                </div>
                              </>
                            ) : data.data.reports[step].inputtype ===
                              "Email" ? (
                              <>
                                <div>
                                  <h3 className={styles.qheading}>
                                    {" "}
                                    {data.data.reports[step].question}
                                  </h3>
                                </div>
                                <div className={styles.career_enrolling}>
                                  <div className={styles.step_input}>
                                    <label className="mb-2">
                                      {data.data.reports[step].placeholder}
                                    </label>
                                    <Field
                                      type="email"
                                      name={data.data.reports[step].API_key}
                                      className={`form-control ${styles.step_input}`}
                                      placeholder={`Enter ${data.data.reports[step].placeholder}`}
                                    />
                                    <span className="err">
                                      <ErrorMessage
                                        name={
                                          data.data.reports[step].API_key
                                        }></ErrorMessage>
                                    </span>
                                  </div>
                                </div>
                              </>
                            ) : data.data.reports[step].inputtype ===
                              "Phone" ? (
                              <>
                                <div>
                                  <h3 className={styles.qheading}>
                                    {" "}
                                    {data.data.reports[step].question}
                                  </h3>
                                </div>
                                <div className={styles.career_enrolling}>
                                  <div className={styles.step_input}>
                                    <label className="mb-2">
                                      {data.data.reports[step].placeholder}
                                    </label>
                                    <div className="d-flex flex-md-nowrap gap-4 flex-wrap">
                                      <Field
                                        type="number"
                                        name="phone"
                                        value={values.phone}
                                        className={`form-control ${styles.step_input}`}
                                        placeholder={`Enter ${data.data.reports[step].placeholder}`}
                                      />
                                      <div className="flexnone">
                                        <button
                                          type="button"
                                          className={`otpButton-ofcnvs w-100 btnwhite  ${styles.form_control}`}
                                          disabled={
                                            !/^\d{10}$/.test(
                                              `${values.phone}`
                                            ) || otpOnceGenrated > 0
                                          }
                                          onClick={() =>
                                            sendOTP(`${values.phone}`)
                                          }>
                                          Get OTP
                                        </button>
                                      </div>
                                    </div>
                                    <span className="err">
                                      <ErrorMessage
                                        name={"phone"}></ErrorMessage>
                                    </span>

                                    {showOTP && (
                                      <Otp
                                        phone={`${values.phone}`}
                                        onChange={(otpArray) =>
                                          console.log(
                                            "Entered OTP:",
                                            otpArray.join("")
                                          )
                                        }
                                        onVerify={() => {
                                          setIsOtpVerified(true);
                                        }}
                                        successsmsg={succededform}
                                        otpValidated={(otpDone) =>
                                          setOtpDone(otpDone)
                                        }
                                        disbaleGetOtp60s={(timer) =>
                                          setotpOnceGenrated(timer)
                                        }
                                      />
                                    )}
                                  </div>
                                  {!otpDone && (
                                    <span className="err">OTP is required</span>
                                  )}
                                </div>
                              </>
                            ) : data.data.reports[step].inputtype ===
                              "Single select" ? (
                              <>
                                <div>
                                  <h3 className={styles.qheading}>
                                    {" "}
                                    {data.data.reports[step].question}
                                  </h3>
                                  <p className={`mt-2 ${styles.fs12}`}>
                                    {data.data.reports[step].placeholder}
                                  </p>
                                </div>
                                <p className="fs-16">
                                  {data.data.reports[step].content}
                                </p>
                                <div className={styles.career_enrolling}>
                                  <ul className={styles.step_radio}>
                                    {data.data.reports[
                                      step
                                    ].answer.answer_value?.map((option, i) => (
                                      <>
                                        <li key={i}>
                                          <Field
                                            type="radio"
                                            name={
                                              data.data.reports[step].API_key
                                            }
                                            value={option.slug}
                                            id={`radiobox-${i}`}
                                          />
                                          <label
                                            htmlFor={`radiobox-${i}`}
                                            className={styles.checkboxLabel}>
                                            {option.name}
                                          </label>
                                        </li>
                                      </>
                                    ))}
                                  </ul>
                                  <div className="err">
                                    <ErrorMessage
                                      name={
                                        data.data.reports[step].API_key
                                      }></ErrorMessage>
                                  </div>
                                </div>
                              </>
                            ) : data.data.reports[step].inputtype ===
                              "Multi select" ? (
                              <>
                                <div>
                                  <h3 className={styles.qheading}>
                                    {" "}
                                    {data.data.reports[step].question}
                                  </h3>
                                </div>
                                <p className="fs-16">
                                  {data.data.reports[step].content}
                                </p>{" "}
                                <h6 className={styles.selectheading}>
                                  {data.data.reports[step].placeholder}{" "}
                                </h6>
                                <div className={styles.career_enrolling}>
                                  <ul className={styles.step_radio}>
                                    {data.data.reports[step].answer.answer_value
                                      .slice(0, 8)
                                      .map((option, i) => (
                                        <li key={i}>
                                          <Field
                                            type="checkbox"
                                            name={
                                              data.data.reports[step].API_key
                                            }
                                            value={option.slug}
                                            id={`checkbox-${i}`}
                                          />
                                          <label
                                            htmlFor={`checkbox-${i}`}
                                            className={styles.checkboxLabel}>
                                            {option.name}
                                          </label>
                                        </li>
                                      ))}
                                  </ul>
                                </div>
                                {data.data.reports[step].dropdown && (
                                  <div className={styles.select_domain}>
                                    <h6>
                                      {data.data.reports[step].dropdown.heading}
                                    </h6>
                                    <Field
                                      as="select"
                                      name={"dropdown"}
                                      className={`form-control ${styles.select_category} form-select`}
                                      onChange={(e: {
                                        target: {value: string};
                                      }) => {
                                        const selectedValue = e.target.value;
                                        const updatedIndustry = [
                                          ...values.industry,
                                        ];

                                        if (
                                          selectedValue &&
                                          !updatedIndustry.includes(
                                            selectedValue
                                          )
                                        ) {
                                          updatedIndustry.push(selectedValue);
                                        }

                                        setFieldValue(
                                          data.data.reports[step].API_key,
                                          updatedIndustry
                                        );
                                      }}>
                                      <option value="">
                                        Select the option
                                      </option>
                                      {data.data.reports[
                                        step
                                      ].dropdown.dropdown_value
                                        .slice(
                                          8,
                                          data.data.reports[step].dropdown
                                            .dropdown_value.length
                                        )
                                        .map((opt, idx) => (
                                          <option key={idx} value={opt.slug}>
                                            {opt.name}
                                          </option>
                                        ))}
                                    </Field>
                                  </div>
                                )}
                                <span className="err">
                                  <ErrorMessage
                                    name={
                                      data.data.reports[step].API_key
                                    }></ErrorMessage>
                                </span>
                              </>
                            ) : null}
                          </>
                        </>
                      )}
                      {!isLoading && (
                        <div className="d-flex align-items-center gap-3 justify-content-end mt-4">
                          {step > 0 && (
                            <div
                              // type="button"
                              className="btnwhite btn"
                              onClick={() => setStep(step - 1)}>
                              Previous
                            </div>
                          )}
                          <button
                            type="submit"
                            className="btnView btn"
                            disabled={
                              !isValid ||
                              !dirty ||
                              (data.data.reports[step].API_key === "phone" &&
                                !otpDone)
                            }>
                            {otpSubmitting ? "Submiting..." : "Next"}
                          </button>
                        </div>
                      )}
                    </Form>
                  )}
                </Formik>
              </>
            )}
          </div>
        </Col>

        <Col lg={4}>
          <ProgressBlueCard
            stepCount={step}
            totalCouts={reportsLength}
            progressData={data.data.sidebar}
          />
        </Col>
      </Row>
    </>
  );
};

export default MultiStepForm;
