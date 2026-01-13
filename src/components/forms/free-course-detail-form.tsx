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
// import { useClientInfo } from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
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

const FreeCurseDetaisForm: React.FC<{courseformdata: courseformdata}> = ({
  courseformdata,
}) => {
  const {executeRecaptcha} = useRecaptcha();
  const {Formik} = formik;
  const [showExtraFields, setShowExtraFields] = useState(false);
  // const [otpError, setOtpError] = useState(false);
  const [succededform, setsuccededform] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [otpDone, setOtpDone] = useState(false);

  // const [OtpVerificationDone, setOtpVerificationDone] = useState(false);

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
      .matches(phonePattern, "Phone number must be exactly 10 digits"),
    email: yup
      .string()
      .matches(emailPattern, "Please enter your work email id")
      .required("Please enter your work email id"),
    // .email("Invalid email format")
    terms_0: yup.boolean().oneOf([true], "Please accept the terms."),
    terms_1: yup.boolean().oneOf([true], "Please accept the consent."),
    terms_2: yup.boolean().oneOf([true], "Please accept the offer."),
  });

  const initialValuesData = {
    firstname: "",
    phone: "",
    email: "",
    terms_0: false,
    terms_1: false,
    terms_2: false,
  };
  const utmValues = useStoredUtmParams();
  const clientIfo = useClientInfo();
  const router = useRouter();

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    const createData = {
      ...values,
      phone: `+91${values.phone}`,
    };
    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}create-student`,
        `/api/create-student`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...createData,
            learn: "Learn App",
            slug: `${router.query.freecourse}`,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("put valid values in the form, email,phone,firstname");
      }
      const result = await response.json();
      if (
        result.raw_return.message === "Success" ||
        result.raw_return.status === 200
      ) {
        setsuccededform(true);
      }
      const userId = result.raw_return.data.user._id;
      const classId = result.classId;

      handleAssing({...values, userId, classId});
      handleLeadsquareSubmit(values);
      resetForm();
      setTimeout(() => {
        handleAssing(values);
      }, 750);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };
  const handleAssing = async (values: {
    firstname: string;
    phone: string;
    email?: string;
    userId?: string;
    classId?: string;
  }) => {
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("freecourseform");
      if (!rectoken) console.log("reCAPTCHA failed, try again.");
      const assingByIdRes = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}assign-course`,
        `/api/assign-course`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: values.userId,
            classId: values.classId,
            firstname: values.firstname,
            recaptcha: rectoken,
          }),
        }
      );

      const assingResponse = await assingByIdRes.json();

      if (assingResponse.redirect_url) {
        window.open(assingResponse.redirect_url, "_blank");
      }
      // console.log("Response from assign API:", assingResponse);
    } catch (error) {
      console.error("Error assigning course:", error);
    }
  };
  const handleLeadsquareSubmit = async (values: {
    firstname: string;
    phone: string;
    email?: string;
    userId?: string;
    classId?: string;
  }) => {
    // console.log("Form Submitted with values:", values);

    const needformData = values;
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("freecourseformsubmitlead");
      if (!rectoken) console.log("reCAPTCHA failed, try again.");
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_FORM_API_URL}wp-json/contact-form-7/v1/contact-forms/548/feedback`,
        `/api/submitlead`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...utmValues,
            ...needformData,
            ...clientIfo,
            formname: "free course details form",
            page_title: "free course details form",
            otp_verify: "YES",
            recaptcha: rectoken,
          }),
        }
      );

      const result = await response.json();
      console.log(result);
      // if (result.status) {
      //   // resetForm();
      //   // router.push("/thank-you");
      // }
    } catch (error) {
      console.error("Error submitting form:", error);
      // alert("Error submitting form. Please try again.");
    }
  };
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const sendOTP = async (phone: string, values: typeof initialValuesData) => {
    setOtpDone(false);
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("freecourseotp");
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
      const loadcaptch = await executeRecaptcha("freecourseotpsubmit");
      if (!loadcaptch) console.log("reCAPTCHA failed, try again.");
      await fetch(
        // `${process.env.NEXT_PUBLIC_FORM_API_URL}wp-json/contact-form-7/v1/contact-forms/548/feedback`,
        `/api/submitlead`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...values,
            ...utmValues,
            ...clientIfo,
            formname: "free course details form",
            page_title: "free course details form",
            otp_verify: "NO",
            recaptcha: loadcaptch,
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
      onSubmit={handleSubmited}
      validateOnBlur={true}
      validateOnChange={true}>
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
          className={`position-relative mt-md-0 pt-md-0 mt-4 pt-3 mb-md-0 mb-4  ${
            showExtraFields ? styles.expand : styles.unexpand
          }`}
          id="course-detail-form">
          <Image
            className={`${styles.corporate_banner_image} ${styles.customheight} w-100 `}
            src={courseformdata?.form_image || bgFallbackImage}
            alt="banner icon bg"
            width={200}
            height={200}
          />

          <div className={`${styles.corporate_banner_form} `}>
            <Form
              noValidate
              onSubmit={handleSubmit}
              className="courseDetailForm">
              <Row className="mb-3">
                <h6 className="text-white text-center pb-1 fw-normal mb-4">
                  Register Now for Free Course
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

                  {/* {showOTP && (
                    <>
                      <Otp
                        successsmsg={succededform}
                        phone={values.phone}
                        onChange={(otpArray) =>
                          console.log("Entered OTP:", otpArray.join(""))
                        }
                        onVerify={() => {
                          setIsOtpVerified(true);
                          setOtpError(false);
                        }}
                      />
                      {otpError && (
                        <div className="text-red-600 mt-2">
                          ⚠️ OTP is required. Please verify it before
                          submitting.
                        </div>
                      )}
                    </>
                  )} */}
                </div>
                {/* {OtpVerificationDone && (
                  <span className="err">Otp required </span>
                )} */}

                <Form.Group as={Col} md="12" className="position-relative mb-3">
                  <Form.Control
                    type="email"
                    placeholder="Work Email"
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

                {courseformdata?.checkboxes_data?.map((checkbox, index) => (
                  <div
                    key={index}
                    className={`${styles.formCheck} form-check mb-2 px-lg-2 `}>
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

export default FreeCurseDetaisForm;
