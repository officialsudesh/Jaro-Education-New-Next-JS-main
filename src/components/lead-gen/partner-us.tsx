import React, {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Container, Row, Col, Button} from "react-bootstrap";
import {Formik, Field, Form, ErrorMessage} from "formik";
import * as Yup from "yup";
import Select from "react-select";
import {PartnerUsProps} from "@/type/partnerusinterface";
import styles from "./leadgen.module.scss";
import Otp from "./otp";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";

const PartnerUsForm: React.FC<PartnerUsProps> = ({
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

  //number, space , special-character validation restriction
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
    country: Yup.string().required("please select country"),
    city: Yup.string().required("please select city"),
    enquiry: Yup.string().required("Please select domain"),
    university: Yup.string().required("Please select university"),
    message: Yup.string().required("Please enter message"),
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
    university: "",
    country: "",
    city: "",
    enquiry: "",
    message: "",
    terms_0: false,
    terms_1: false,
  };

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("partnerfrm");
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
          formname: "lead gen partner-us form",
          page_title: "lead gen partner-us form",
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
      const rectoken = await executeRecaptcha("partner0tp");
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
      const loadTken = await executeRecaptcha("partner0tpsubmit");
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
          formname: "lead gen partner-us form",
          page_title: "lead gen partner-us form",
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
                {({setFieldValue, isSubmitting, values}) => (
                  <Form>
                    <Row>
                      <Col md={6}>
                        <div className={styles.formGroup}>
                          <label htmlFor="firstname">First Name</label>
                          <Field
                            id="firstname"
                            className={`${styles.formControl} form-control`}
                            name="firstname"
                            placeholder="First Name"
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

                      <Col md={6}>
                        <div className={styles.formGroup}>
                          <label htmlFor="lastname">Last Name</label>
                          <Field
                            id="lastname"
                            className={`${styles.formControl} form-control`}
                            name="lastname"
                            placeholder="Last Name"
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

                      <Col md={12}>
                        <div className={styles.formGroup}>
                          <label htmlFor="email">Email</label>
                          <Field
                            type="email"
                            className={`${styles.formControl} form-control`}
                            name="email"
                            placeholder="example@youremail.com"
                            id="email"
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

                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="enquiry">Program Type</label>
                          <Select
                            options={leadgen_form_data.programes}
                            placeholder="Select Program Type"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="enquiry"
                            id="enquiry"
                            value={
                              leadgen_form_data.programes.find(
                                (opt) => opt.value === values.enquiry
                              ) || null
                            }
                            onChange={(option) =>
                              setFieldValue(
                                "enquiry",
                                option ? option.value : ""
                              )
                            }
                          />
                          <ErrorMessage
                            name="enquiry"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>
                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="university">University</label>
                          <Select
                            options={leadgen_form_data.universitys}
                            placeholder="Select University"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="university"
                            id="university"
                            value={
                              leadgen_form_data.universitys.find(
                                (opt) => opt.value === values.university
                              ) || null
                            }
                            onChange={(option) =>
                              setFieldValue(
                                "university",
                                option ? option.value : ""
                              )
                            }
                          />
                          <ErrorMessage
                            name="university"
                            component="span"
                            className={styles.error}
                          />
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="country">Country</label>
                          <Select
                            options={leadgen_form_data.country}
                            placeholder="Select Country"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="country"
                            id="country"
                            value={
                              leadgen_form_data.country.find(
                                (opt) => opt.value === values.country
                              ) || null
                            }
                            onChange={(option) =>
                              setFieldValue(
                                "country",
                                option ? option.value : ""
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

                      <Col md={6}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="city">City</label>
                          <Select
                            options={leadgen_form_data.citys}
                            placeholder="Select city"
                            className="react-custom-select"
                            classNamePrefix="react-select"
                            name="city"
                            id="city"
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

                      <Col md={12}>
                        <div className={`${styles.formGroup} form-Group`}>
                          <label htmlFor="message">Message</label>
                          <Field
                            as="textarea"
                            className={`${styles.formControl} form-control`}
                            name="message"
                            placeholder="Message"
                            id="message"
                            rows="1"
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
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

export default PartnerUsForm;
