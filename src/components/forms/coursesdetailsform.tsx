import {useState} from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Image from "next/image";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import * as yup from "yup";
import bgFallbackImage from "../../../public/images/form-bg-image.png";
import styles from "../../components/corporate-connect/banner/corporateForm.module.scss";
import {Field} from "formik";
import Otp from "@/components/lead-gen/otp";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";

interface courseformdata {
  form_image: string;
  city_options: cityArr[];
  workexp_options: workArr[];
  checkboxes_data: CheckBoxArr[];
}
interface cityArr {
  value: string;
  label: string;
}
interface workArr {
  value: string;
  label: string;
}
interface CheckBoxArr {
  title: string;
}

const CoursesDetailsForm: React.FC<{courseformdata: courseformdata}> = ({
  courseformdata,
}) => {
  const {executeRecaptcha} = useRecaptcha();

  const {Formik} = formik;
  const [showExtraFields, setShowExtraFields] = useState(false);

  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;

  const schema = yup.object().shape({
    firstname: yup
      .string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required("Please enter your Full Name"),
    phone: yup
      .string()
      .required("Please enter your 10 digit Phone Number")
      .matches(phonePattern, "Phone must be exactly 10 digits"),
    // /^\d{10}$/
    email: yup
      .string()
      .matches(emailPattern, "Please enter your work email id")
      .required("Please enter your work email id"),
    city: yup.string().required("Please enter City"),
    experiance: yup.string().required("Please select your experience"),
    message: yup
      .string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required("Please enter a message"),
    terms_0: yup.boolean().oneOf([true], "Please accept the terms."),
    terms_1: yup.boolean().oneOf([true], "Please accept the consent."),
    terms_2: yup.boolean().oneOf([true], "Please accept the offer."),
  });

  const initialValuesData = {
    firstname: "",
    phone: "",
    email: "",
    city: "",
    experiance: "",
    message: "",
    terms_0: false,
    terms_1: false,
    terms_2: false,
  };
  const router = useRouter();
  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();

  // const pagepath = indexslug || universitydetail;

  const pagename =
    router.asPath.split("/")[1] === "our-associations"
      ? "university details form"
      : "course details form";
  // const { indexslug, universitydetail } = router.query;
  console.log(pagename, "pageName1111");

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    if (!executeRecaptcha) return;
    const rectoken = await executeRecaptcha("register_form1");
    if (!rectoken) return alert("reCAPTCHA failed, try again.");

    const formdata = values;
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
            ...formdata,
            ...cleintInfo,
            formname: pagename,
            page_title: pagename,
            recaptcha: rectoken,
            otp_verify: "YES",
          }),
        }
      );

      const result = await response.json();
      // console.log("Response from server:", result);
      // alert("Form submitted successfully!");
      if (result.status === "success") {
        router.push("/thank-you");
        resetForm();
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      // alert("Error submitting form. Please try again.");
    }
  };

  const [succededform, setsuccededform] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [otpDone, setOtpDone] = useState(false);
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const sendOTP = async (phone: string, values: typeof initialValuesData) => {
    setOtpDone(false);

    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("register_form2");
      if (!rectoken) console.log("reCAPTCHA failed, try again.");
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
      } else {
        // alert("Failed to send OTP. Please try again.");
      }
      if (!executeRecaptcha) return;
      const loadToken = await executeRecaptcha("register_form3");
      if (!loadToken) console.log("reCAPTCHA failed, try again.");
      await fetch(
        // `${process.env.NEXT_PUBLIC_FORM_API_URL}wp-json/contact-form-7/v1/contact-forms/548/feedback`,
        `/api/submitlead`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...utmParams,
            ...values,
            ...cleintInfo,
            formname: pagename,
            page_title: pagename,
            recaptcha: loadToken,
            otp_verify: "NO",
          }),
        }
      );
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  const handleFocus = () => {
    setShowExtraFields(true);
  };

  return (
    <Formik
      initialValues={initialValuesData}
      validationSchema={schema}
      onSubmit={handleSubmited}>
      {({
        handleSubmit,
        handleChange,
        setFieldValue,
        values,
        touched,
        errors,
        isSubmitting,
      }) => (
        <div
          className={`position-relative mt-md-0 pt-md-0 mt-4 pt-3 mb-md-0 mb-4 h-100 ${
            showExtraFields ? styles.expand : styles.unexpand
          }`}
          id="course-detail-form">
          <Image
            className={`${styles.corporate_banner_image} course-BgImage w-100`}
            src={courseformdata?.form_image || bgFallbackImage}
            alt="banner icon bg"
            width={800}
            height={650}
          />

          <div
            className={`${styles.corporate_banner_form} `}
            //  style={{
            //   backgroundImage: `url(${courseformdata?.form_image})`,
            //   backgroundSize: 'cover',
            //   backgroundRepeat: 'no-repeat',
            //   height: '100%',
            //   width: '100%',
            //   borderRadius : '32px',
            //   padding: '40px 0'
            // }}
          >
            <Form
              noValidate
              onSubmit={handleSubmit}
              className="courseDetailForm">
              {/* <p className="fs-20 my-0 mb-3">{courseformdata.title}</p> */}
              <Row className="mb-3">
                <h6 className="text-white text-center pb-1 fw-normal mb-4">
                  Register Now for Courses
                </h6>
                <Form.Group as={Col} md="12" className="position-relative mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Full Name"
                    name="firstname"
                    value={values.firstname}
                    onClick={handleFocus}
                    isInvalid={!!errors.firstname}
                    className={`${styles.form_control}`}
                    autoComplete="off"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "firstname",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                    // onChange={handleChange}
                  />
                  <span className="err">{errors.firstname}</span>
                </Form.Group>

                <div className="mb-3">
                  <div className="d-flex">
                    <Form.Group
                      as={Col}
                      md="9"
                      xs="7"
                      className="position-relative me-1">
                      <Form.Control
                        type="number"
                        placeholder="Phone Number"
                        name="phone"
                        value={values.phone}
                        onClick={handleFocus}
                        isInvalid={!!errors.phone}
                        className={`${styles.form_control}`}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue(
                            "phone",
                            e.target.value.replace(/^\s+/, "")
                          )
                        }
                      />
                      <span className="err">{errors.phone}</span>
                    </Form.Group>

                    <Form.Group
                      as={Col}
                      md="3"
                      xs="5"
                      className="position-relative">
                      <button
                        type="button"
                        className={`otpButton-ofcnvs w-100 assistanceFormOtp ${styles.form_control}`}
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
                </div>

                <Form.Group as={Col} md="12" className="position-relative mb-3">
                  <Form.Control
                    type="email"
                    placeholder="Work email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onClick={handleFocus}
                    isInvalid={!!errors.email}
                    className={`${styles.form_control}`}
                    onKeyDown={(e) => {
                      if (e.key === " ") {
                        e.preventDefault();
                      }
                    }}
                  />
                  <span className="err">{errors.email}</span>
                </Form.Group>

                <Form.Group
                  as={Col}
                  md="12"
                  className="position-relative mb-3 select_domain">
                  <Form.Select
                    className={`select_category form-control ${
                      touched.city && errors.city
                        ? "invalid"
                        : values.city
                        ? "valid"
                        : ""
                    }`}
                    name="city"
                    id="city"
                    value={values.city}
                    onClick={handleFocus}
                    onChange={handleChange}
                    required>
                    <option value="">Select City</option>

                    {courseformdata &&
                      courseformdata.city_options.length > 0 &&
                      courseformdata.city_options.map((option, index) => (
                        <option key={index} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                  </Form.Select>
                  <span className="err">{errors.city}</span>
                </Form.Group>

                <Form.Group
                  as={Col}
                  md="12"
                  className="position-relative mb-3 select_domain">
                  <Form.Select
                    className={`select_category form-control ${
                      touched.experiance && errors.experiance
                        ? "invalid"
                        : values.experiance
                        ? "valid"
                        : ""
                    }`}
                    name="experiance"
                    id="experiance"
                    value={values.experiance}
                    onChange={handleChange}
                    required>
                    <option value="">Select Work Experience</option>
                    {courseformdata &&
                      courseformdata.workexp_options.length > 0 &&
                      courseformdata.workexp_options.map((option, index) => (
                        <option key={index} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                  </Form.Select>
                  <span className="err">{errors.experiance}</span>{" "}
                </Form.Group>

                <Form.Group as={Col} md="12" className="position-relative mb-3">
                  <Form.Control
                    rows={1}
                    as="textarea"
                    placeholder="Message"
                    name="message"
                    value={values.message}
                    isInvalid={!!errors.message}
                    className={`${styles.form_control}`}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "message",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                  />
                  <span className="err">{errors.message}</span>
                </Form.Group>

                {courseformdata &&
                  courseformdata.checkboxes_data.length > 0 &&
                  courseformdata.checkboxes_data.map((checkbox, index) => (
                    <Col md={12} className="mt-2" key={index}>
                      <div
                        className={`${styles.formCheck} form-check mb-2 px-0`}>
                        <label
                          htmlFor={`terms_${index}`}
                          className="form-check-label">
                          <Field
                            type="checkbox"
                            name={`terms_${index}`}
                            id={`terms_${index}`}
                            className={`${styles.formCheckInput} form-check-input`}
                          />
                          {checkbox.title}
                        </label>
                        <span className="err ps-1">
                          {touched[`terms_${index}` as keyof typeof touched] &&
                            errors[`terms_${index}` as keyof typeof errors]}
                        </span>
                      </div>
                    </Col>
                  ))}
              </Row>
              <div className="text-center">
                <Button
                  type="submit"
                  className="btnView pointer border-0 d-inline-flex courseDetailButton"
                  disabled={!otpDone}>
                  {isSubmitting ? "Submiting..." : "Submit"}
                </Button>
              </div>
            </Form>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default CoursesDetailsForm;
