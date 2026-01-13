import React, {useState} from "react";
import {Button, Row, Col} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import * as formik from "formik";
import * as yup from "yup";
import Link from "next/link";
import {ErrorMessage, Field} from "formik";
import Otp from "@/components/lead-gen/otp";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";
interface NeedAssistanceForm {
  heading: string;
  description: string;
  timing: string;
  form_data: needOfiiceArr[];
  terms: agreeTermsArr[];
  city_dropdown: cityArr[];
}
interface needOfiiceArr {
  footer_heading: string;
  form_footer_content: string;
}

interface agreeTermsArr {
  checkbox_content: string;
}
interface cityArr {
  value: string;
  label: string;
}

const AssistanceForm: React.FC<NeedAssistanceForm> = ({
  heading,
  description,
  timing,
  form_data,
  terms,
  city_dropdown,
}) => {
  const {Formik} = formik;

  // const eemailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/;
  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;

  const schema = yup.object().shape({
    firstname: yup
      .string()
      .matches(namePattern, " Please enter valid name")
      .required("Please enter name"),
    email: yup
      .string()
      .matches(emailPattern, "Please enter valid email")
      .required("Please enter email"),
    phone: yup
      .string()
      .matches(phonePattern, "Please enter valid number")
      .required("Please enter phone number"),
    city: yup.string().required("Please select city"),
    message: yup.string().required("Please write message"),
    terms_0: yup
      .boolean()
      .oneOf([true], "Terms must be accepted")
      .required("Terms must be accepted"),
    terms_1: yup
      .boolean()
      .oneOf([true], " Programs must be accepted")
      .required("Programs must be accepted"),
    terms_2: yup
      .boolean()
      .oneOf([true], " Offers and promotional must be accepted")
      .required("Offers and promotional must be accepted"),
  });

  const initialValuesData = {
    firstname: "",
    email: "",
    phone: "",
    city: "",
    message: "",
    terms_0: false,
    terms_1: false,
    terms_2: false,
  };
  const router = useRouter();
  const page_title = router.asPath === "/" ? "Home page" : "Jaro connect page";
  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();
  const [otpDone, setOtpDone] = useState(false);
  const [succededform, setsuccededform] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const {executeRecaptcha} = useRecaptcha();

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    if (!executeRecaptcha) return;
    const rectoken = await executeRecaptcha("needassistanceform");
    if (!rectoken) console.log("reCAPTCHA failed, try again.");
    const needformData = values;
    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_FORM_API_URL}wp-json/contact-form-7/v1/contact-forms/548/feedback`,
        `/api/submitlead`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...utmParams,
            ...needformData,
            ...cleintInfo,
            formname: "Need Assistant form",
            page_title: page_title,
            otp_verify: "YES",
            recaptcha: rectoken,
          }),
        }
      );

      const result = await response.json();
      if (result.status && otpDone) {
        resetForm();
        router.push("/thank-you");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };
  // const [timeoutCount, setTimeOutCOunt] = useState(1);

  const sendOTP = async (phone: string, values: typeof initialValuesData) => {
    setOtpDone(false);
    if (!executeRecaptcha) return;
    const rectoken = await executeRecaptcha("needassistanceform");
    if (!rectoken) console.log("reCAPTCHA failed, try again.");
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
          recaptcha: rectoken,
        }),
      });

      if (response.ok) {
        // setotpOnceGenrated(true);
        // alert('OTP sent successfully!');
        setShowOTP(true);
      }

      // 2. Submit partial data
      await fetch(`/api/submitlead`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...utmParams,
          ...cleintInfo,
          ...values,
          formname: "Need Assistant form",
          page_title: page_title,
          otp_verify: "NO",
          recaptcha: rectoken,
        }),
      });
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  // console.log(
  //   otpDone,
  //   otpOnceGenrated,
  //   "succededformsuccededformsuccededformsuccededform"
  // );

  return (
    <Formik
      initialValues={initialValuesData}
      validationSchema={schema}
      onSubmit={handleSubmited}>
      {({
        handleSubmit,
        handleChange,
        values,
        touched,
        errors,
        isSubmitting,
        setFieldValue,
      }) => (
        <Form noValidate onSubmit={handleSubmit} className="assistance_form">
          <h5
            className="ft_64 raleway-ff fw-semibold text-white"
            dangerouslySetInnerHTML={{__html: `${heading}`}}></h5>
          <p>{description}</p>
          <h6 className="text-md-center">{timing}</h6>
          <Row>
            <Form.Group
              as={Col}
              md="6"
              className="mb-4 pb-2"
              controlId="validationFormik01">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                name="firstname"
                value={values.firstname}
                // onChange={handleChange}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFieldValue("firstname", e.target.value.replace(/^\s+/, ""))
                }
                isInvalid={!!errors.firstname}
              />
              <span className="err mt-2">{errors.firstname}</span>
              {/* <Form.Control.Feedback type="invalid">
                {errors.firstname}
              </Form.Control.Feedback> */}
            </Form.Group>
            <Form.Group
              as={Col}
              md="6"
              className="mb-4 pb-2"
              controlId="validationFormik02">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                name="email"
                value={values.email}
                onChange={handleChange}
                isValid={touched.email && !errors.email}
                isInvalid={!!errors.email}
                onKeyDown={(e) => {
                  if (e.key === " ") {
                    e.preventDefault();
                  }
                }}
              />
              <span className="err mt-2">{errors.email}</span>
            </Form.Group>

            <div className="d-flex mb-3">
              <Form.Group
                as={Col}
                md="9"
                xs="7"
                className="position-relative me-1">
                <div>
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Phone Number"
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    isValid={touched.phone && !errors.phone}
                  />
                </div>
                <span className="err mt-2">{errors.phone}</span>
              </Form.Group>

              <Form.Group
                as={Col}
                md="3"
                xs="5"
                className="position-relative mt-4 pt-2">
                <button
                  type="button"
                  className={`otpButton-ofcnvs w-100 assistanceFormOtp`}
                  disabled={
                    !/^\d{10}$/.test(values.phone) || otpOnceGenrated > 0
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
                  disbaleGetOtp60s={(timer) => setotpOnceGenrated(timer)}
                />
              </div>
            )}

            <Form.Group as={Col} md={12} className="mb-4 pb-2 ">
              <Form.Label>City</Form.Label>
              <Form.Select
                name="city"
                className="form-control"
                value={values.city}
                onChange={handleChange}>
                <option value="">City</option>
                {city_dropdown?.map((option, index) => (
                  <option key={index} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Form.Select>
              <span className="err mt-2">{errors.city}</span>
            </Form.Group>

            {/* <Form.Group
              as={Col}
              md="12"
              className="mb-4 pb-2"
              controlId="validationFormik04"
            >
              <Form.Label>City</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your city"
                name="city"
                value={values.city}
                onChange={handleChange}
                isValid={touched.city && !errors.city}
                isInvalid={!!errors.city}
              />
              <Form.Control.Feedback type="invalid">
                {errors.city}
              </Form.Control.Feedback>
            </Form.Group> */}

            <Form.Group
              as={Col}
              md="12"
              className="mb-4 pb-2"
              controlId="validationFormik04">
              <Form.Label>Message</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your message"
                name="message"
                value={values.message}
                isValid={touched.message && !errors.message}
                isInvalid={!!errors.message}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFieldValue("message", e.target.value.replace(/^\s+/, ""))
                }
                // onChange={handleChange}
              />
              <span className="err mt-2">{errors.message}</span>
              {/* <Form.Control.Feedback type="invalid">
                {errors.message}
              </Form.Control.Feedback> */}
            </Form.Group>
          </Row>

          {terms?.map((term, index) => (
            <Form.Group className="mb-2" key={index}>
              <Field
                type="checkbox"
                name={`terms_${index}`}
                as={Form.Check}
                label={term.checkbox_content}
              />
              {/* Show error message */}
              <ErrorMessage
                name={`terms_${index}`}
                component="span"
                className="text-danger err"
              />
            </Form.Group>
          ))}

          <Button type="submit" disabled={!otpDone}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </Button>

          <Row>
            {form_data?.map((item, index) => {
              const columnSizes = [5, 4, 3]; // defining column sizes in order
              return (
                <Col key={index} lg={columnSizes[index]} className="enquiry">
                  <div>
                    <h6>{item.footer_heading}</h6>
                    {item.footer_heading === "Eemail" ? (
                      <Link href={`emailto:${item.form_footer_content}`}>
                        {item.form_footer_content}
                      </Link>
                    ) : item.footer_heading === "Career Expert:" ? (
                      <Link href={`tel:${item.form_footer_content}`}>
                        {item.form_footer_content}
                      </Link>
                    ) : (
                      <p>{item.form_footer_content}</p>
                    )}
                  </div>
                </Col>
              );
            })}
          </Row>
        </Form>
      )}
    </Formik>
  );
};

export default AssistanceForm;
function executeRecaptcha(arg0: string) {
  throw new Error("Function not implemented.");
}
