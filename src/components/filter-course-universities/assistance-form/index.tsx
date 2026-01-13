import Image from "next/image";
import React, {useState} from "react";
import {Button, Col, Container, Form, Row} from "react-bootstrap";
import styles from "./assistance.module.scss";
import * as formik from "formik";
import * as yup from "yup";
import Link from "next/link";
import {assisformProps} from "@/type/allcourses";
import Otp from "@/components/lead-gen/otp";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";

interface FormValues {
  email: string;
  firstname: string;
  phone: string;
  city: string;
  message: string;
  [key: `terms_${number}`]: boolean;
}

const AssistanceForm = ({
  heading,
  short_description,
  timing,
  image,
  cards,
  checkboxs_data,
  city_dropdown,
}: assisformProps) => {
  const {executeRecaptcha} = useRecaptcha();
  const router = useRouter();
  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();

  const {Formik} = formik;

  const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;
  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;

  const schemaFields: Record<string, yup.AnySchema> = {
    firstname: yup
      .string()
      .matches(namePattern, "Name must only contain letters and spaces")
      .required("Name is required"),
    email: yup
      .string()
      .matches(emailPattern, "Invalid email format")
      .required("Email is required"),
    phone: yup
      .string()
      .matches(phonePattern, "Mobile number must be 10 digits")
      .required("Mobile number is required"),
    city: yup.string().required("Please select a city"),
    message: yup.string().required("Message is required"),
  };

  //terms and condition
  //Checkboxes
  checkboxs_data.forEach((_, i) => {
    schemaFields[`terms_${i}`] = yup
      .boolean()
      .oneOf([true], `${checkboxs_data[i].title} must be accepted`)
      .required(`${checkboxs_data[i].title} mus t be accepted`);
  });

  const schema = yup.object().shape(schemaFields);

  const initialValuesData: FormValues = {
    firstname: "",
    email: "",
    phone: "",
    city: "",
    message: "",
    ...Object.fromEntries(checkboxs_data.map((_, i) => [`terms_${i}`, false])),
  };
  //terms and condition
  // const formName = "abut us form";
  const formName =
    router.pathname === "/about-us"
      ? "about us form"
      : "all courses universities filter form";
  console.log("Form Submitted with values:", router.asPath);
  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    const formdata = values;
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("assistanceform");
      if (!rectoken) console.log("reCAPTCHA failed, try again.");
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_FORM_API_URL}/wp-json/contact-form-7/v1/contact-forms/${formId}/feedback`,
        `/api/submitlead`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            ...utmParams,
            ...formdata,
            ...cleintInfo,
            formname: formName,
            page_title: formName,
            otp_verify: "YES",
            recaptcha: rectoken,
          }),
        }
      );

      const result = await response.json();
      console.log("Response from server:", result);
      if (result.status) {
        resetForm();
        router.push("/thank-you");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      // alert("Error submitting form. Please try again.");
    }
  };

  //send otp
  const [otpDone, setOtpDone] = useState(false);
  const [succededform, setsuccededform] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const sendOTP = async (phone: string, values: typeof initialValuesData) => {
    setOtpDone(false);
    try {
      if (!executeRecaptcha) return;
      const loadToken = await executeRecaptcha("assistanceformotp");
      if (!loadToken) console.log("reCAPTCHA failed, try again.");
      setShowOTP(false);
      setsuccededform(false);
      const response = await fetch(`/api/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: phone,
          recaptcha: loadToken,
        }),
      });

      if (response.ok) {
        // alert('OTP sent successfully!');
        setShowOTP(true);
      }
      if (!executeRecaptcha) return;
      const loadTokensubmit = await executeRecaptcha(
        "assistanceformsubmitlead"
      );
      if (!loadTokensubmit) console.log("reCAPTCHA failed, try again.");
      // 2. Submit partial data
      await fetch(`/api/submitlead`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...utmParams,
          ...values,
          ...cleintInfo,
          formname: formName,
          page_title: formName,
          otp_verify: "NO",
          recaptcha: loadTokensubmit,
        }),
      });
      //  else {
      //   alert("Failed to send OTP. Please try again.");
      // }
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section className={`secPad ${styles.assis}`}>
      <Container className="tertiary-container">
        <div className={styles.assis__content}>
          <h6
            className={`ft_60 fw-bold mb-md-3 mb-2 text-center poppins-700 jsform-assis-element`}
            dangerouslySetInnerHTML={{__html: heading}}></h6>
          <p
            className={`fs-16 mb-1 text-center poppins-400 jsform-assis-element ${styles.clrgray}`}>
            {short_description}
          </p>
          <p
            className={`fs-16 fw-bold  text-center poppins-700 mb-md-4 mb-2  jsform-assis-element ${styles.clrgray}`}>
            {timing}
          </p>

          <Row as="ul" className="list-unstyled jsform-assis-element">
            {cards &&
              cards.map((cardItems, index) => (
                <Col key={index} as="li" md={3}>
                  <div className="d-flex gap-3">
                    <div className="flex-shrink-0">
                      <figure>
                        <Image
                          className={styles.needassistanceIcon}
                          src={cardItems.needassistace_image}
                          alt="Jaro Education"
                          height={48}
                          width={48}
                        />
                      </figure>
                    </div>
                    <div className="flex-grow-1">
                      <label className={`${styles.clrgray} fs-14 mb-1`}>
                        {cardItems.needassistace_heading}
                      </label>
                      {cardItems.needassistace_links ? (
                        <Link
                          href={
                            cardItems.needassistace_links.includes("@")
                              ? `mailto:${cardItems.needassistace_links}`
                              : `tel:${cardItems.needassistace_links}`
                          }
                          className={`fs-12 poppins-700 d-block ${styles.mailclr}`}>
                          {cardItems.needassistace_content}
                        </Link>
                      ) : (
                        <p
                          className={`fs-12 poppins-700 d-block ${styles.mailclr}`}>
                          {cardItems.needassistace_content}
                        </p>
                      )}
                    </div>
                  </div>
                </Col>
              ))}
          </Row>

          <Row className="mt-5">
            <Col lg={6} className="d-none d-lg-block">
              <figure className="text-center h-100">
                <Image
                  className={styles.formLeftIcon}
                  src={image}
                  width={500}
                  height={500}
                  alt="Jaro Education"
                />
              </figure>
            </Col>
            <Col lg={6}>
              <div className={styles.assis__formwrap}>
                <Formik
                  validationSchema={schema}
                  onSubmit={handleSubmited}
                  initialValues={initialValuesData}>
                  {({
                    handleSubmit,
                    handleChange,
                    values,
                    errors,
                    setFieldValue,
                    isSubmitting,
                  }) => (
                    <Form
                      noValidate
                      onSubmit={handleSubmit}
                      className={`${styles.contactform}`}>
                      <Row className="g-4">
                        <Form.Group as={Col} md={6}>
                          <Form.Label>Name</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Please enter your Full Name"
                            name="firstname"
                            className={`bg-transparent ${styles.contactinput}`}
                            value={values.firstname}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                              setFieldValue(
                                "firstname",
                                e.target.value.replace(/^\s+/, "")
                              )
                            }
                            // onChange={handleChange}
                          />
                          <span className={`${styles.err} mt-2`}>
                            {errors.firstname}
                          </span>
                        </Form.Group>

                        <Form.Group as={Col} md={6}>
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Please enter your Email ID"
                            name="email"
                            className={`bg-transparent ${styles.contactinput}`}
                            value={values.email}
                            onChange={handleChange}
                            onKeyDown={(e) => {
                              if (e.key === " ") {
                                e.preventDefault();
                              }
                            }}
                          />
                          <span className={`${styles.err} mt-2`}>
                            {errors.email}
                          </span>
                        </Form.Group>

                        <div className="d-flex justify-content-between">
                          <Form.Group as={Col} md={9} className="me-2">
                            <Form.Label>Phone</Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Please enter your Phone Number"
                              name="phone"
                              className={`bg-transparent ${styles.contactinput}`}
                              value={values.phone}
                              onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                              ) =>
                                setFieldValue(
                                  "phone",
                                  e.target.value.replace(/^\s+/, "")
                                )
                              }
                              // onChange={handleChange}
                            />
                            <span className={`${styles.err} mt-2`}>
                              {errors.phone}
                            </span>
                          </Form.Group>

                          <Form.Group as={Col} md={3} className="mt-4 pt-2">
                            <button
                              type="button"
                              className={`searchFormOtp w-100 `}
                              disabled={
                                !/^\d{10}$/.test(values.phone) ||
                                otpOnceGenrated > 0
                              }
                              onClick={() => sendOTP(values.phone, values)}>
                              Get OTP
                            </button>
                          </Form.Group>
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

                        <Form.Group
                          as={Col}
                          md={12}
                          className={styles.select_domain}>
                          <Form.Label>City</Form.Label>
                          <Form.Select
                            name="city"
                            className={`bg-transparent ${styles.select_category}`}
                            value={values.city}
                            onChange={handleChange}>
                            <option value="">City</option>
                            {city_dropdown.map((option, index) => (
                              <option key={index} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </Form.Select>
                          <span className={`${styles.err} mt-2`}>
                            {errors.city}
                          </span>
                        </Form.Group>

                        <Form.Group>
                          <Form.Label>Message</Form.Label>
                          <Form.Control
                            as="textarea"
                            placeholder="Comments"
                            rows={2}
                            name="message"
                            className={`bg-transparent ${styles.contactarea}`}
                            value={values.message}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                              setFieldValue(
                                "message",
                                e.target.value.replace(/^\s+/, "")
                              )
                            }
                            // onChange={handleChange}
                          />
                          <span className={`${styles.err} mt-2`}>
                            {errors.message}
                          </span>
                        </Form.Group>

                        {checkboxs_data.map((checkboxesItems, index) => (
                          <Form.Group key={index}>
                            <div
                              className={`d-flex gap-3 align-items-center ${styles.checkboxes}`}>
                              <Form.Check
                                id={`terms_${index}`}
                                type="checkbox"
                                name={`terms_${index}`}
                                className="bg-transparent mt-0"
                                checked={values[`terms_${index}`]}
                                onChange={() =>
                                  setFieldValue(
                                    `terms_${index}`,
                                    !values[`terms_${index}`]
                                  )
                                }
                              />
                              <Form.Label
                                htmlFor={`terms_${index}`}
                                className={`mb-0 ${styles.temrs}`}>
                                {checkboxesItems.title}
                              </Form.Label>
                            </div>
                            <span className={styles.err}>
                              {errors[`terms_${index}`] as string}
                            </span>
                          </Form.Group>
                        ))}
                      </Row>

                      <Button
                        type="submit"
                        className={`btnView border-1 d-inline-block pointer w-100 mt-4 text-center ${styles.submitbtn}`}
                        disabled={!otpDone}
                        variant="">
                        {isSubmitting ? "Submitting..." : "Send Message"}
                      </Button>
                    </Form>
                  )}
                </Formik>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default AssistanceForm;
