import React, {useEffect, useState} from "react";
import {Container, Row, Col, Button} from "react-bootstrap";
import {
  Formik,
  Field,
  Form,
  ErrorMessage,
  FormikHelpers,
  // useFormikContext,
} from "formik";
import * as Yup from "yup";
import Select from "react-select";
import {StudentSupportProps} from "@/type/student-support";
import styles from "./leadgen.module.scss";
import modalstyles from "../careers/UploadModal/Uploadmodal.module.scss";
import Otp from "./otp";
// import { useRouter } from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRouter} from "next/router";
import {useRecaptcha} from "@/hooks/useRecaptcha";
// import { StudentSupportFormProps } from "@/type/student-support";
interface OptionType {
  label: string;
  value: string;
}

const StudentSupportFormOffcavas: React.FC = () => {
  const {executeRecaptcha} = useRecaptcha();

  const [formData, setFormData] = useState<StudentSupportProps>();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const showData = await fetch(
          // `${process.env.NEXT_PUBLIC_BASE_API_URL}page/lead-gen-student-support`,
          `/api/lead-gen-student-support`,
          {
            method: "POST",
          }
        );
        const studentData = await showData.json();
        setFormData(studentData.data);
        return {
          props: {studentData, fallback: false},
        };
      } catch (error) {
        return {props: {error: error}};
      }
    };
    fetchData();
  }, []);

  const programmOptions = formData?.banner?.leadgen_form_data.programes || [];
  const enquiryoptions = formData?.banner?.leadgen_form_data.querytype || [];
  const universityOptions =
    formData?.banner?.leadgen_form_data.universitys || [];
  const checkboxes = formData?.banner?.checkboxes || [];
  // const namePattern = /^[A-Za-z\s]+$/;
  const namePattern = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
  // const emailPattern = /\.com$/;
  // console.log(formData, programmOptions, "formDataformDataformDataformData");
  const validationSchema = Yup.object().shape({
    firstname: Yup.string()
      .matches(namePattern, "Name must only contain letters and spaces")
      .required("Please enter first name"),
    lastname: Yup.string()
      .matches(namePattern, "Name must only contain letters and spaces")
      .required("Please enter last name"),
    phone: Yup.string()
      .matches(/^[0-9]+$/, "Only numbers are allowed")
      .min(10, "Must be at least 10 digits")
      .required("please enter phone number"),
    email: Yup.string()
      // .matches( "Enter valid email")
      .email("Invalid email format")
      .required("Please enter email"),
    universityname: Yup.string().required("Please select university name"),
    programtype: Yup.string().required("Please select program name"),
    querytype: Yup.string().required("Please select query type"),
    subject: Yup.string().required("Please write subject"),
    message: Yup.string().required("Please write message"),
    terms_0: Yup.boolean()
      .oneOf([true], "You must accept the terms and conditions")
      .required("You must accept the terms and conditions"),
    terms_1: Yup.boolean()
      .oneOf([true], "You must accept the consent")
      .required("You must accept the consent"),
  });

  const initialValuesData = {
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    universityname: "",
    programtype: "",
    querytype: "",
    message: "",
    subject: "",
    file: "",
    terms_0: false,
    terms_1: false,
  };

  const [file, setFile] = useState<File | null>(null);
  const [successsmsg, setSuccesss] = useState(false);
  const [succededform, setsuccededform] = useState(false);

  const [univOption, setUnivOption] = useState<OptionType | null>(null);
  const [programOption, setProgramOption] = useState<OptionType | null>(null);
  const [queryOption, setQueryOption] = useState<OptionType | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFieldValue: FormikHelpers<unknown>["setFieldValue"]
  ) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size <= 20 * 1024 * 1024) {
        setFile(selectedFile);
        setFieldValue("file", selectedFile?.name);
        console.log("File selected: ", selectedFile?.name);
      } else {
        alert("Please upload a file less than 20MB.");
      }
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  const clientInfo = useClientInfo();
  const utmParaValues = useStoredUtmParams();
  const router = useRouter();

  const handleSubmit = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("studentfrm");
      if (!rectoken) return alert("reCAPTCHA failed, try again.");
      setSuccesss(true);
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}submitzoho`,
        "/api/submitlead-zoho",
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...clientInfo,
            ...utmParaValues,
            ...values,
            formname: "student help form",
            page_title: "student help form",
            otp_verify: "YES",
            recaptcha: rectoken,
          }),
        }
      );

      const result = await response.json();
      console.log("Form Submitted:", result);

      setTimeout(() => {
        if (result.status === "success") {
          setSuccesss(false);
          setFile(null);
          resetForm();
          setUnivOption(null);
          setProgramOption(null);
          setQueryOption(null);
          setsuccededform(true);
          router.push("/thank-you");
          resetForm();
        }
      }, 500);
      // router.push("/thank-you");
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [otpDone, setOtpDone] = useState(false);
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const sendOTP = async (phone: string, values: typeof initialValuesData) => {
    setOtpDone(false);
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("studentfrm0tp");
      if (!rectoken) return alert("reCAPTCHA failed, try again.");
      setShowOTP(false);
      setsuccededform(false);
      const response = await fetch(`/api/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: phone,
          recaptcha: rectoken,
        }),
      });

      if (response.ok) {
        // alert('OTP sent successfully!');
        setShowOTP(true);
      }

      if (!executeRecaptcha) return;
      const loadTken = await executeRecaptcha("studentfrm0tp");
      if (!loadTken) return alert("reCAPTCHA failed, try again.");

      await fetch(
        `/api/submitlead-zoho`,
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}submitzoho`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...clientInfo,
            ...utmParaValues,
            ...values,
            formname: "student hep form",
            page_title: "student hep form",
            otp_verify: "NO",
            recaptcha: loadTken,
          }),
        }
      );
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  // console.log(universityOptions, "universityOptionsuniversityOptions");

  return (
    <section
      className={`${styles.leadGen} position-relative mt-0 mb-0 custom-atudent-support pb-4`}>
      <Container className="tertiary-container">
        <div className={`${styles.leadForm} position-relative px-md-3`}>
          <div className={`${styles.leadContent} mb-4 py-4 pt-0`}>
            <h2
              dangerouslySetInnerHTML={{
                __html: `${formData?.banner.title}`,
              }}></h2>
            <h4>{formData?.banner.description}</h4>
          </div>
          <Formik
            initialValues={initialValuesData}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}>
            {({setFieldValue, values, isSubmitting}) => (
              <Form>
                <Row>
                  <Col md={6}>
                    <div className={`${styles.formGroup}`}>
                      <label htmlFor="firstname">First Name</label>
                      <Field
                        id="firstname"
                        className={`${styles.formControl} form-control`}
                        name="firstname"
                        placeholder="First Name"
                        value={values.firstname}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue(
                            "firstname",
                            e.target.value.replace(/^\s+/, "")
                          )
                        }
                      />
                      <ErrorMessage
                        name="firstname"
                        component="span"
                        className={styles.error}
                      />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className={styles.formGroup}>
                      <label htmlFor="lastname">Last Name</label>
                      <Field
                        id="lastname"
                        className={`${styles.formControl} form-control`}
                        name="lastname"
                        placeholder="Last Name"
                        value={values.lastname}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue(
                            "lastname",
                            e.target.value.replace(/^\s+/, "")
                          )
                        }
                      />
                      <ErrorMessage
                        name="lastname"
                        component="span"
                        className={styles.error}
                      />
                    </div>
                  </Col>
                  <Col md={12}>
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Email</label>
                      <Field
                        type="email"
                        className={`${styles.formControl} form-control`}
                        name="email"
                        placeholder="example@youremail.com"
                        id="email"
                        value={values.email}
                        onKeyDown={(
                          e: React.KeyboardEvent<HTMLInputElement>
                        ) => {
                          if (e.key === " ") {
                            e.preventDefault();
                          }
                        }}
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
                      <label htmlFor="phone">Phone</label>
                      <div className="d-flex align-items-center">
                        <Field
                          type="number"
                          className={`${styles.formControl} form-control`}
                          name="phone"
                          placeholder="Phone number"
                          id="phone"
                        />
                        <ErrorMessage
                          name="phone"
                          component="span"
                          className={`${styles.error} phoneNumber`}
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
                      {showOTP && (
                        <div className="mb-3">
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
                        </div>
                      )}
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className={`${styles.formGroup} form-Group`}>
                      <label htmlFor="universityname">University Name</label>
                      <Select
                        options={universityOptions}
                        placeholder="Select University Name"
                        className="react-custom-select"
                        classNamePrefix="react-select"
                        name="universityname"
                        id="universityname"
                        value={univOption}
                        onChange={(option) => {
                          setUnivOption(option);
                          setFieldValue(
                            "universityname",
                            option ? option.value : ""
                          );
                        }}
                      />
                      <ErrorMessage
                        name="universityname"
                        component="span"
                        className={styles.error}
                      />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className={`${styles.formGroup} form-Group`}>
                      <label htmlFor="programtype">Program Name</label>
                      <Select
                        options={programmOptions}
                        placeholder="Select Program Name"
                        className="react-custom-select"
                        classNamePrefix="react-select"
                        name="programtype"
                        id="programtype"
                        value={programOption}
                        onChange={(option) => {
                          setProgramOption(option);
                          setFieldValue(
                            "programtype",
                            option ? option.value : ""
                          );
                        }}
                      />
                      <ErrorMessage
                        name="programtype"
                        component="span"
                        className={styles.error}
                      />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className={`${styles.formGroup} form-Group`}>
                      <label htmlFor="querytype">Query Type</label>
                      <Select
                        options={enquiryoptions}
                        placeholder="Select Query Type"
                        className="react-custom-select"
                        classNamePrefix="react-select"
                        name="querytype"
                        id="querytype"
                        value={queryOption}
                        onChange={(option) => {
                          setQueryOption(option);
                          setFieldValue(
                            "querytype",
                            option ? option.value : ""
                          );
                        }}
                      />
                      <ErrorMessage
                        name="querytype"
                        component="span"
                        className={styles.error}
                      />
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className={styles.formGroup}>
                      <label htmlFor="subject">Subject</label>
                      <Field
                        id="subject"
                        className={`${styles.formControl} form-control`}
                        name="subject"
                        value={values.subject}
                        placeholder="Enter your subject"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue(
                            "subject",
                            e.target.value.replace(/^\s+/, "")
                          )
                        }
                      />
                      <ErrorMessage
                        name="subject"
                        component="span"
                        className={styles.error}
                      />
                    </div>
                  </Col>

                  <Col md={12}>
                    <div className={`${styles.formGroup} form-Group`}>
                      <label htmlFor="message">Message</label>
                      <Field
                        as="textarea"
                        className={`${styles.formControl} form-control`}
                        name="message"
                        placeholder="Message"
                        id="message"
                        value={values.message}
                        rows="1"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue(
                            "message",
                            e.target.value.replace(/^\s+/, "")
                          )
                        }
                      />
                      <ErrorMessage
                        name="message"
                        component="span"
                        className={styles.error}
                      />
                    </div>
                  </Col>

                  <Col md={12}>
                    <div className={`${styles.formGroup} form-Group`}>
                      <label htmlFor="preferredLocation">Attach File</label>
                      <div
                        className={`${modalstyles["jar-uploadbox"]} pointer ${
                          !file ? "" : modalstyles["fileadded"]
                        } upload-box mb-3 text-center`}>
                        {!file ? (
                          <label
                            className={`pointer ${modalstyles["jar-uploadlabel"]}`}
                            htmlFor="file">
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
                            <span className="text-truncate">{file.name}</span>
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
                          id="file"
                          type="file"
                          accept=".pdf,image/*"
                          onChange={(e) => handleFileChange(e, setFieldValue)}
                          className="d-none"
                          name="file"
                        />
                      </div>
                      <p className="mb-0 fs12-note">maximum 20MB</p>
                    </div>
                  </Col>

                  {checkboxes.map((checkbox, index) => (
                    <Col md={12} key={index}>
                      <div className={styles.formCheck}>
                        <label>
                          <Field
                            type="checkbox"
                            name={`terms_${index}`}
                            id={`terms_${index}`}
                            className={`${styles.formCheckInput} form-check-input`}
                          />
                          {checkbox.text}
                        </label>
                        <ErrorMessage
                          name={`terms_${index}`}
                          component="span"
                          className={styles.error}
                        />
                      </div>
                    </Col>
                  ))}

                  <Col md={12} className="d-flex justify-content-center">
                    <Button
                      type="submit"
                      className={`btnView border-1 d-inline-block pointer w-100 mt-4 text-center ${styles.submitbtn}`}
                      disabled={!otpDone}
                      variant="">
                      {isSubmitting ? "Submitting..." : "Send Message"}
                    </Button>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </div>
      </Container>
    </section>
  );
};

export default StudentSupportFormOffcavas;
