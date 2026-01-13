import React, {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Container, Row, Col} from "react-bootstrap";
import {Formik, Field, Form, ErrorMessage} from "formik";
import * as Yup from "yup";
import Select from "react-select";
import {LeadGenfromProps} from "@/type/leadgeninterface";
import Otp from "./otp";
import styles from "./leadgen.module.scss";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";

const namePattern = /^[A-Za-z\s]+$/;
const phonePattern = /^[0-9]{10}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;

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
    .matches(emailPattern, "Enter valid email")
    .email("Invalid email format")
    .required("please enter email"),
  city: Yup.string().required("please select city"),
  work: Yup.string().required("please select work experience"),
  enquiry: Yup.string().required("Please select domain"),
  careertransistion: Yup.string().required("please enter career transition"),
  description: Yup.string()
    .min(10, "Message should be at least 10 characters long")
    .required("Message is required"),
  terms_0: Yup.boolean()
    .oneOf([true], "You must accept the term and conditions")
    .required("You must accept the terms and conditions"),
  terms_1: Yup.boolean()
    .oneOf([true], "You must accept the the consent")
    .required("You must accept the the consent"),
});

const initialValuesData = {
  firstname: "",
  lastname: "",
  phone: "",
  email: "",
  country: "",
  city: "",
  enquiry: "",
  work: "",
  designation: "",
  careertransistion: "",
  description: "",
  terms_0: false,
  terms_1: false,
  // terms_2: false
};

const LeadGenForm: React.FC<LeadGenfromProps> = ({
  image,
  title,
  description,
  query_assistance,
  contact_info,
  checkboxes,
  leadgen_form_data,
}) => {
  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [succededform, setsuccededform] = useState(false);
  const [otpDone, setOtpDone] = useState(false);
  const router = useRouter();
  const clientInfo = useClientInfo();
  const utmParaValues = useStoredUtmParams();

  const {executeRecaptcha} = useRecaptcha();

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("cnotactuseadgen");
      if (!rectoken) return alert("reCAPTCHA failed, try again.");
      const response = await fetch(`/api/submitlead`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          ...clientInfo,
          ...utmParaValues,
          ...values,
          formname: "lead gen contact us",
          page_title: "lead gen contact us",
          otp_verify: "YES",
          recaptcha: rectoken,
        }),
      });

      const result = await response.json();
      console.log("Form Submitted:", result);

      setTimeout(() => {
        if (result.status === "success") {
          resetForm();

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
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const sendOTP = async (phone: string, values: typeof initialValuesData) => {
    setOtpDone(false);
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("cnotactuleadgenotp");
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
      const loadTken = await executeRecaptcha("cnotactuleadgesubmit");
      if (!loadTken) return alert("reCAPTCHA failed, try again.");
      await fetch(`/api/submitlead`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          ...clientInfo,
          ...utmParaValues,
          ...values,
          formname: "lead gen contact us",
          page_title: "lead gen contact us",
          otp_verify: "NO",
          recaptcha: loadTken,
        }),
      });
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section className={`${styles.leadGen} position-relative secPad`}>
      <div className="leftgradient"></div>
      <div className="rightgradient"></div>
      <Container className="tertiary-container">
        <Row>
          <Col md={5}>
            <Image
              className={`${styles.leadFormIcon} w-100`}
              width={450}
              height={940}
              src={image}
              alt={"lead gen icon"}
            />
            <div className="mb-5 mb-md-0">
              <p
                className="my-md-4 py-3"
                dangerouslySetInnerHTML={{__html: `${query_assistance}`}}></p>
              {contact_info.map((contactItem, index) => (
                <div key={index} className={`${styles.careerContent} d-flex`}>
                  <div className="flex-shrink-0">
                    <Image
                      width={50}
                      height={50}
                      src={contactItem.icon}
                      alt={"lead gen icon"}
                    />
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <h6>{contactItem.label}</h6>
                    {contactItem.ctalink && (
                      <Link href={contactItem.ctalink} className="text-dark">
                        {contactItem.content}
                      </Link>
                    )}
                    {!contactItem.ctalink && <p>{contactItem.content}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Col>
          <Col md={7}>
            <div
              className={`${styles.leadForm} position-relative mb-4 mb-md-0`}>
              <div className={`${styles.leadContent}`}>
                <h2 dangerouslySetInnerHTML={{__html: `${title}`}}></h2>
                <h4>{description}</h4>
              </div>
              <Formik
                initialValues={initialValuesData}
                validationSchema={validationSchema}
                onSubmit={handleSubmited}>
                {({
                  setFieldValue,
                  handleSubmit,
                  handleChange,
                  values,
                  isSubmitting,
                }) => (
                  <Form noValidate onSubmit={handleSubmit}>
                    <Row>
                      {/* First Name */}
                      <Col md={6}>
                        <div className={styles.formGroup}>
                          <label htmlFor="firstName">First Name</label>
                          <Field
                            id="firstname"
                            name="firstname"
                            placeholder="First Name"
                            className={`${styles.formControl} form-control`}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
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

                      {/* Last Name */}
                      <Col md={6}>
                        <div className={styles.formGroup}>
                          <label htmlFor="lastname">Last Name</label>
                          <Field
                            id="lastname"
                            name="lastname"
                            placeholder="Last Name"
                            className={`${styles.formControl} form-control`}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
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

                      {/* Phone Number + OTP */}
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

                      {/* Email */}
                      <Col md={12}>
                        <div className={styles.formGroup}>
                          <label htmlFor="email">Email</label>
                          <Field
                            type="email"
                            name="email"
                            id="email"
                            placeholder="example@youremail.com"
                            className={`${styles.formControl} form-control`}
                            onChange={handleChange}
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

                      {/* City */}
                      <Col md={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="city">City</label>
                          <Select
                            options={leadgen_form_data.citys}
                            placeholder="Select city"
                            name="city"
                            id="city"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            value={
                              leadgen_form_data.citys.find(
                                (opt) => opt.value === values.city
                              ) || null
                            }
                            onChange={(option) =>
                              setFieldValue("city", option ? option.value : "")
                            }
                          />
                          <ErrorMessage
                            name="city"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      {/* Work Experience */}
                      <Col md={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="work">Work Experience</label>
                          <Select
                            options={leadgen_form_data.workexperiances}
                            placeholder="Work Experience"
                            name="work"
                            id="work"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            value={
                              leadgen_form_data.workexperiances.find(
                                (opt) => opt.value === values.work
                              ) || null
                            }
                            onChange={(option) =>
                              setFieldValue("work", option?.value || "")
                            }
                          />
                          <ErrorMessage
                            name="work"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      {/* Enquiry Domains */}
                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="enquiry">Enquiry Domains</label>
                          <Select
                            options={leadgen_form_data.enquerydomains}
                            placeholder="Select Domain"
                            name="enquiry"
                            id="enquiry"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            value={
                              leadgen_form_data.enquerydomains.find(
                                (opt) => opt.value === values.enquiry
                              ) || null
                            }
                            onChange={(option) =>
                              setFieldValue("enquiry", option?.value || "")
                            }
                          />
                          <ErrorMessage
                            name="enquiry"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      {/* Career Transition */}
                      <Col md={12}>
                        <div className={styles.formGroup}>
                          <label htmlFor="careertransistion">
                            Career Transition
                          </label>
                          <Field
                            id="careertransistion"
                            name="careertransistion"
                            placeholder="Write Career Transition"
                            className={`${styles.formControl} form-control`}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                              setFieldValue(
                                "careertransistion",
                                e.target.value.replace(/^\s+/, "")
                              )
                            }
                          />
                          <ErrorMessage
                            name="careertransistion"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      {/* Description (Message Box) */}
                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="description">Message</label>
                          <Field
                            as="textarea"
                            name="description"
                            id="description"
                            rows="1"
                            placeholder="Write your message"
                            className={`${styles.formControl} form-control`}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                              setFieldValue(
                                "description",
                                e.target.value.replace(/^\s+/, "")
                              )
                            }
                          />
                          <ErrorMessage
                            name="description"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>

                      {/* Checkbox fields */}
                      {checkboxes.map((checkData, index) => (
                        <div key={index} className={styles.formCheck}>
                          <label>
                            <Field type="checkbox" name={`terms_${index}`} />
                            {checkData.text}
                          </label>
                          <ErrorMessage
                            name={`terms_${index}`}
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      ))}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={!otpDone}
                        className={`${styles.submitButton} btn btnView border-0 mx-auto`}>
                        {isSubmitting ? "Submiting..." : "Submit"}
                      </button>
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

export default LeadGenForm;
