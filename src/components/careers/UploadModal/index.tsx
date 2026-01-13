import React, {useEffect, useState} from "react";
import {Container, Row, Col, Button} from "react-bootstrap";
import {Formik, Field, Form, ErrorMessage} from "formik";
import * as Yup from "yup";
import Select from "react-select";
import styles from "../../lead-gen/leadgen.module.scss";
import modalstyles from "./Uploadmodal.module.scss";
import Otp from "@/components/lead-gen/otp";
import {LeadGenfromProps} from "@/type/career";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";
interface careersFormData {
  data: {
    career_form: optionsProps;
  };
}
interface optionsProps {
  city_options: optionValuesProps[];
  departments_names: optionValuesProps[];
  workexp_options: optionValuesProps[];
  country_names: optionValuesProps[];
}
interface optionValuesProps {
  value: string;
  label: string;
}

const UploadModal: React.FC<LeadGenfromProps> = () => {
  //checkboxes - need to added in jsx
  const {executeRecaptcha} = useRecaptcha();

  const router = useRouter();
  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();
  const [careersData, setCareersData] = useState<careersFormData>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [succededform, setsuccededform] = useState(false);
  const [otpDone, setOtpDone] = useState<boolean | null>(null);
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  // api call careers form data
  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const response = await fetch(
          // `${process.env.NEXT_PUBLIC_BASE_API_URL}career`,
          `/api/careers-data`,
          {
            method: "POST",
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        setCareersData(data);
      } catch (err) {
        setError(err as string);
      } finally {
        setLoading(false);
      }
    };

    fetchCareers();
  }, []);

  if (loading) return <p>Loading careers form...</p>;
  if (error) return <p style={{color: "red"}}>Error: {error}</p>;

  // console.log(careersData, "careersDatacareersDatacareersData");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (
        selectedFile.type === "application/pdf" &&
        selectedFile.size <= 5 * 1024 * 1024
      ) {
        setFile(selectedFile);
      } else {
        alert("Please upload a PDF file less than 5MB.");
      }
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  const emailPattern =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;
  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;

  const validationSchema = Yup.object().shape({
    firstname: Yup.string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required("please enter first name"),
    lastname: Yup.string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required("please enter last name"),
    phone: Yup.string()
      .matches(phonePattern, "Only numbers are allowed")
      .min(10, "Must be at least 10 digits")
      .required("please enter phone number"),
    email: Yup.string()
      .matches(emailPattern, "Invalid email format")
      .required("please enter email"),
    country: Yup.string().required("please select country"),
    city: Yup.string().required("please select city"),
    deparment: Yup.string().required("Please select deparment"),
    workexperience: Yup.string().required("please select work experience"),
    current_ctc: Yup.string()
      .required("Please enter your current CTC")
      .matches(
        /^[0-9a-zA-Z.\s]+$/,
        "Only letters, numbers, dot (.) and spaces are allowed"
      ),

    location: Yup.string().required("Please enter preferred location"),
    // fileUpload: Yup.mixed()
    //   .required("Please select a resume or cover letter")
    //   .test("fileType", "Only PDF files are allowed", (value) => {
    //     return value && (value as File).type === "application/pdf";
    //   })

    //   .test("fileSize", "File must be less than 5MB", (value) => {
    //     return value && (value as File).size <= 5 * 1024 * 1024;
    //   }),
  });

  const initialValuesData = {
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    country: "",
    city: "",
    deparment: "",
    workexperience: "",
    current_ctc: "",
    location: "",
    file: "",
  };

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    const careerformData = values;
    try {
      // if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("careerform");
      // if (!rectoken) console.log("reCAPTCHA failed, try again.");
      const response = await fetch(
        `/api/submitlead`,
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}submitlead`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...utmParams,
            ...careerformData,
            ...cleintInfo,
            formname: "Career form",
            page_title: "Career form",
            otp_verify: "YES",
            recaptcha: rectoken,
          }),
        }
      );

      const result = await response.json();
      if (result.status) {
        resetForm();
        router.push("/thank-you");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const sendOTP = async (phone: string, values: typeof initialValuesData) => {
    try {
      setOtpDone(false);
      setShowOTP(false);
      setsuccededform(false);

      // if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("careerformotp");
      // if (!rectoken) console.log("reCAPTCHA failed, try again.");

      const response = await fetch(
        `/api/send-otp`,
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}send-otp-mobile`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phone: phone,
            recaptcha: rectoken,
          }),
        }
      );

      if (response.ok) {
        // alert('OTP sent successfully!');
        setShowOTP(true);
      }
      // if (!executeRecaptcha) return;
      const loadCaptch = await executeRecaptcha("careerformsubmitlead");
      // if (!loadCaptch) console.log("reCAPTCHA failed, try again.");
      await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}submitlead`
        `/api/submitlead`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...values,
            ...utmParams,
            ...cleintInfo,
            formname: "Career form",
            page_title: "Career form",
            otp_verify: "NO",
            recaptcha: loadCaptch,
          }),
        }
      );
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      className={`${styles.leadGen} position-relative mt-0 py-4 career-form`}>
      <Container className="tertiary-container">
        <Row>
          <Col md={12}>
            <div className={`${styles.leadForm} position-relative px-0`}>
              <Formik
                initialValues={initialValuesData}
                validationSchema={validationSchema}
                onSubmit={handleSubmited}>
                {({setFieldValue, values, handleSubmit, isSubmitting}) => (
                  <Form onSubmit={handleSubmit} noValidate>
                    <Row className={modalstyles["jar-formrow"]}>
                      <Col xs={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="firstname">First Name</label>
                          <Field
                            className={`${styles.formControl} form-control`}
                            placeholder="First Name"
                            id="firstname"
                            name="firstname"
                          />
                          <ErrorMessage
                            name="firstname"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col xs={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="lastname">Last Name</label>
                          <Field
                            className={`${styles.formControl} form-control`}
                            placeholder="Last Name"
                            id="lastname"
                            name="lastname"
                          />
                          <ErrorMessage
                            name="lastname"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="email">Email</label>
                          <Field
                            className={`${styles.formControl} form-control`}
                            placeholder="example@youremail.com"
                            type="email"
                            name="email"
                            id="email"
                          />
                          <ErrorMessage
                            name="email"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col md={12}>
                        <div className={styles.formGroup}>
                          <label htmlFor="phonenumber">Phone</label>
                          <div className="d-flex align-items-center">
                            <Field
                              type="number"
                              className={`${styles.formControl} form-control`}
                              placeholder="phonenumber"
                              name="phone"
                              id="phone"
                            />

                            <button
                              type="button"
                              className={styles.otpButton}
                              disabled={
                                !/^\d{10}$/.test(values.phone) ||
                                otpOnceGenrated > 0
                              }
                              onClick={() => sendOTP(values.phone, values)}>
                              Get OTP
                            </button>
                          </div>
                          <div>
                            <ErrorMessage
                              name="phone"
                              component="span"
                              className={`${styles.error} phone`}
                            />
                          </div>
                          {showOTP && (
                            <Otp
                              successsmsg={succededform}
                              phone={values.phone}
                              onChange={(otpArray) =>
                                console.log("Entered OTP:", otpArray.join(""))
                              }
                              onVerify={() => {
                                setIsOtpVerified(true);
                              }}
                              otpValidated={(otpDone) => setOtpDone(otpDone)}
                              disbaleGetOtp60s={(timer) =>
                                setotpOnceGenrated(timer)
                              }
                            />
                          )}
                        </div>
                      </Col>

                      <Col xs={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="country">Country</label>
                          <Select
                            options={
                              careersData?.data.career_form.country_names
                            }
                            placeholder="Select Country"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="country"
                            id="country"
                            onChange={(selectedOption) =>
                              setFieldValue(
                                "country",
                                selectedOption ? selectedOption.value : ""
                              )
                            }
                          />
                          <ErrorMessage
                            name="country"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col xs={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="city">City</label>
                          <Select
                            options={careersData?.data.career_form.city_options}
                            placeholder="Select city"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="city"
                            id="city"
                            onChange={(selectedOption) =>
                              setFieldValue(
                                "city",
                                selectedOption ? selectedOption.value : ""
                              )
                            }
                          />
                          <ErrorMessage
                            name="city"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="deparment">
                            Which department you are interested in ?
                          </label>
                          <Select
                            options={
                              careersData?.data.career_form.departments_names
                            }
                            // options={
                            //   // careersData?.data.career_form.department_names
                            //   department_names
                            // }
                            placeholder="Select Department"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="deparment"
                            id="deparment"
                            onChange={(selectedOption) =>
                              setFieldValue(
                                "deparment",
                                selectedOption ? selectedOption.value : ""
                              )
                            }
                          />
                          <ErrorMessage
                            name="deparment"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="workexperience">
                            Work Experience
                          </label>
                          <Select
                            options={
                              careersData?.data.career_form.workexp_options
                            }
                            placeholder="Work Experience"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="workexperience"
                            id="workexperience"
                            onChange={(selectedOption) =>
                              setFieldValue(
                                "workexperience",
                                selectedOption ? selectedOption.value : ""
                              )
                            }
                          />
                          <ErrorMessage
                            name="workexperience"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col xs={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="current_ctc">Current CTC</label>
                          <Field
                            type="text"
                            className={`${styles.formControl} form-control`}
                            name="current_ctc"
                            placeholder="Enter Current CTC"
                            id="current_ctc"
                          />
                          <ErrorMessage
                            name="current_ctc"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col xs={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="location">Preferred Location</label>
                          <Field
                            type="text"
                            className={`${styles.formControl} form-control`}
                            name="location"
                            placeholder="location"
                            id="location"
                          />
                          <ErrorMessage
                            name="location"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="preferredLocation">
                            Submit your cover letter or resume
                          </label>
                          <div
                            className={`${modalstyles["jar-uploadbox"]} ${
                              !file ? "" : modalstyles["fileadded"]
                            } upload-box mb-3 text-center`}>
                            {!file ? (
                              <label
                                className={modalstyles["jar-uploadlabel"]}
                                htmlFor="resumeUpload">
                                <svg
                                  width="21"
                                  height="20"
                                  viewBox="0 0 21 20"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M1.5 3.25V5H6.12868C6.32759 5 6.51836 4.92098 6.65901 4.78033L8.1893 3.25L6.65901 1.71967C6.51836 1.57902 6.32759 1.5 6.12868 1.5H3.25C2.2835 1.5 1.5 2.2835 1.5 3.25ZM0 3.25C0 1.45507 1.45507 0 3.25 0H6.12868C6.72542 0 7.29771 0.23705 7.71967 0.65901L9.5607 2.5H16.75C18.5449 2.5 20 3.95507 20 5.75V9.8096C19.5557 9.3832 19.051 9.0194 18.5 8.7322V5.75C18.5 4.7835 17.7165 4 16.75 4H9.5607L7.71967 5.84099C7.29771 6.26295 6.72542 6.5 6.12868 6.5H1.5V14.75C1.5 15.7165 2.2835 16.5 3.25 16.5H9.3135C9.4858 17.0335 9.7253 17.5368 10.0218 18H3.25C1.45507 18 0 16.5449 0 14.75V3.25ZM21 14.5C21 17.5376 18.5376 20 15.5 20C12.4624 20 10 17.5376 10 14.5C10 11.4624 12.4624 9 15.5 9C18.5376 9 21 11.4624 21 14.5ZM15 17.5C15 17.7761 15.2239 18 15.5 18C15.7761 18 16 17.7761 16 17.5V12.7071L17.6464 14.3536C17.8417 14.5488 18.1583 14.5488 18.3536 14.3536C18.5488 14.1583 18.5488 13.8417 18.3536 13.6464L15.8536 11.1464C15.6583 10.9512 15.3417 10.9512 15.1464 11.1464L12.6464 13.6464C12.4512 13.8417 12.4512 14.1583 12.6464 14.3536C12.8417 14.5488 13.1583 14.5488 13.3536 14.3536L15 12.7071V17.5Z"
                                    fill="#888888"
                                  />
                                </svg>
                              </label>
                            ) : (
                              <div
                                className={`${modalstyles["jar-filepreview"]} file-preview`}>
                                <span className="text-truncate">
                                  {file.name}
                                </span>
                                <svg
                                  onClick={removeFile}
                                  width="17"
                                  height="16"
                                  viewBox="0 0 17 16"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M0.89705 0.553791L0.96967 0.46967C1.23594 0.2034 1.6526 0.1792 1.94621 0.39705L2.03033 0.46967L8.5 6.939L14.9697 0.46967C15.2626 0.17678 15.7374 0.17678 16.0303 0.46967C16.3232 0.76256 16.3232 1.23744 16.0303 1.53033L9.561 8L16.0303 14.4697C16.2966 14.7359 16.3208 15.1526 16.1029 15.4462L16.0303 15.5303C15.7641 15.7966 15.3474 15.8208 15.0538 15.6029L14.9697 15.5303L8.5 9.061L2.03033 15.5303C1.73744 15.8232 1.26256 15.8232 0.96967 15.5303C0.67678 15.2374 0.67678 14.7626 0.96967 14.4697L7.439 8L0.96967 1.53033C0.7034 1.26406 0.6792 0.847401 0.89705 0.553791Z"
                                    fill="#171717"
                                  />
                                </svg>
                              </div>
                            )}
                            <input
                              id="resumeUpload"
                              type="file"
                              accept=".pdf"
                              onChange={handleFileChange}
                              name="fileUpload"
                              hidden
                            />
                          </div>
                          <p className="mb-0">PDF only, max 5MB</p>
                          <ErrorMessage
                            name="fileUpload"
                            component="div"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      <Button
                        type="submit"
                        className={`btnView border-1 d-inline-block pointer w-100 mt-4 text-center ${styles.submitbtn}`}
                        disabled={!otpDone}
                        variant="">
                        {isSubmitting ? "Submitting..." : "Send Message"}
                      </Button>
                    </Row>
                  </Form>
                )}
              </Formik>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default UploadModal;
