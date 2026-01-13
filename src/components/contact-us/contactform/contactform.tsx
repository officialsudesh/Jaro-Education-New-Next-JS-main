import {Button, Row} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import * as formik from "formik";
import * as yup from "yup";
import styles from "./contactform.module.scss";
import Image from "next/image";
import letsTalksvg from "../../../../public/svgs/letstaltsvg.svg";
import {useState} from "react";
import Otp from "@/components/lead-gen/otp";
import {checkboxProps} from "@/type/contactusinterface";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";
interface contact_form_dataprops {
  city_options: optionsProps[];
  preffdomain_options: optionsProps[];
  careertran_options: optionsProps[];
  workexp_options: optionsProps[];
  checkboxes_data: checkboxProps[];
}
interface optionsProps {
  value: string;
  label: string;
}
function ContactForm(contact_form_data: contact_form_dataprops) {
  const {Formik} = formik;

  const [succededform, setsuccededform] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [, setIsOtpVerified] = useState(false);
  const [otpDone, setOtpDone] = useState(false);
  const router = useRouter();
  const [isExpand, setIsExpand] = useState(false);
  const [formStatus, setFormStatus] = useState(false);

  // const emailPattern =
  //   /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;
  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;

  const schema = yup.object().shape({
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
    city: yup.string().required("City is required"),
    country: yup.string().notRequired(), // remove if not used
    message: yup.string().required("Message is required"),
    experiance: yup.string().required("Experience is required"),
    preferred_domain: yup.string().required("Preferred domain is required"),
    // career_transition: yup.string().required("Career transition is required"),
    preferred_contact_methods: yup
      .array()
      .of(yup.string().required())
      .required("Preferred contact method is required")
      .min(3, "Select all check boxes"),
  });

  const initialValues = {
    firstname: "",
    email: "",
    phone: "",
    city: "",
    country: "",
    message: "",
    experiance: "",
    preferred_domain: "",
    careertransition: "",
    preferred_contact_methods: [] as string[],
  };

  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();

  const pageName =
    router.pathname === "/contact-us"
      ? "Contact us form"
      : "university or our-associations form";

  const {executeRecaptcha} = useRecaptcha();

  const handleSubmitForm = async (
    values: typeof initialValues,
    {resetForm}: {resetForm: () => void}
  ) => {
    if (!executeRecaptcha) return;
    const rectoken = await executeRecaptcha("contactus");
    if (!rectoken) console.log("reCAPTCHA failed, try again.");

    const formData = values;

    try {
      setFormStatus(true);
      setsuccededform(false);

      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_FORM_API_URL}/wp-json/contact-form-7/v1/contact-forms/${formId}/feedback`,
        `/api/submitlead`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            ...utmParams,
            ...formData,
            ...cleintInfo,
            formname: pageName,
            page_title: pageName,
            otp_verify: "YES",
            recaptcha: rectoken,
          }),
        }
      );

      const result = await response.json();
      if (result.status && otpDone) {
        setsuccededform(true);
        resetForm();
        setShowOTP(false);
        setIsOtpVerified(false);
        router.push("/thank-you");
      }
      setFormStatus(false);
    } catch (err) {
      console.error("Form submit error:", err);
    }
  };

  const handleFocusOrClick = () => setIsExpand(true);
  const toggleExpand = () => setIsExpand((prev) => !prev);
  const [otpOnceGenrated, setotpOnceGenrated] = useState<number>(0);

  const sendOTP = async (phone: string, values: typeof initialValues) => {
    setOtpDone(false);

    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("contactusotp");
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
      }
      if (!executeRecaptcha) return;
      const loadCaptch = await executeRecaptcha("contactusubmitlead");
      if (!loadCaptch) console.log("reCAPTCHA failed, try again.");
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
          formname: pageName,
          page_title: pageName,
          otp_verify: "NO",
          recaptcha: loadCaptch,
        }),
      });
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div id="scollTop-tabs next-section">
      <Formik
        validationSchema={schema}
        onSubmit={handleSubmitForm}
        initialValues={initialValues}>
        {({
          handleSubmit,
          handleChange,
          setFieldValue,
          values,
          errors,
          touched,
          isSubmitting,
        }) => (
          <Form
            noValidate
            onSubmit={handleSubmit}
            className={styles.contactform}>
            <div
              className="d-flex gap-4 align-items-center mb-4 pb-md-3 pointer"
              onClick={toggleExpand}>
              <Image
                src={letsTalksvg}
                width={42}
                height={42}
                alt="Let's Talk Jaro Education"
                className={isExpand ? styles.rotateicon : styles.rotate}
              />
              <h4 className={`raleway-ff fw-semibold ${styles.fs48}`}>
                Let{"'"}s Talk!
              </h4>
            </div>

            <Row className="mb-4">
              <Form.Group className={styles.formgroup}>
                <div className="d-md-flex d-block gap-3 align-items-center">
                  <Form.Label className="flexnone">Hi, I am </Form.Label>
                  <Form.Control
                    type="text"
                    name="firstname"
                    placeholder="Enter your name"
                    className={`bg-transparent border-0 ${styles.contactinput}`}
                    value={values.firstname}
                    // onChange={handleChange}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "firstname",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                    onFocus={handleFocusOrClick}
                  />
                </div>
                <span className={styles.err}>{errors.firstname}</span>
              </Form.Group>

              <Form.Group className={styles.formgroup}>
                <div className="d-md-flex d-block gap-3 align-items-center">
                  <Form.Label className="flexnone">Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    className={`bg-transparent border-0  ${styles.contactinput}`}
                    value={values.email}
                    onChange={handleChange}
                    onKeyDown={(e) => {
                      if (e.key === " ") {
                        e.preventDefault();
                      }
                    }}
                    onFocus={handleFocusOrClick}
                    autoComplete="off"
                  />
                </div>
                <span className={styles.err}>{errors.email}</span>
              </Form.Group>
              <div
                className={`mt-0 ${
                  isExpand ? styles.formexpand : styles.collapsed
                }`}>
                <Form.Group className={styles.formgroup}>
                  <div className="d-flex gap-3 align-items-center flex-wrap flex-lg-nowrap">
                    <Form.Label className="flexnone">Mobile Number</Form.Label>
                    <div className="d-flex gap-3 align-items-center">
                      <span className={styles.num}>+91</span>
                      <Form.Control
                        autoComplete="off"
                        type="number"
                        name="phone"
                        className={`bg-transparent border-0 ${styles.contactinput}`}
                        value={values.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <button
                      type="button"
                      className={`btnwhite border-0 ${styles.otpButton} ms-auto pointer flexnone`}
                      disabled={
                        !/^\d{10}$/.test(values.phone) || otpOnceGenrated > 0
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
                        disbaleGetOtp60s={(timer) => setotpOnceGenrated(timer)}
                      />
                    </div>
                  )}
                  <span className={styles.err}>{errors.phone}</span>
                </Form.Group>

                <Form.Group className={styles.formgroup}>
                  <div className="d-md-flex d-block gap-3 align-items-center">
                    <Form.Label className="flexnone">City</Form.Label>
                    <Form.Select
                      name="city"
                      value={values.city}
                      onChange={handleChange}
                      className={`bg-transparent border-0 py-2 ${styles.contactinput}`}>
                      <option value="">Select your city</option>
                      {contact_form_data.city_options.map((itms, inx) => (
                        <option value={itms.value} key={inx}>
                          {itms.label}
                        </option>
                      ))}
                    </Form.Select>
                  </div>
                  <span className={styles.err}>{errors.city}</span>
                </Form.Group>

                <Form.Group className={styles.formgroup}>
                  <div className="d-md-flex d-block gap-3 align-items-center">
                    <Form.Label className="flexnone">
                      Work Experience
                    </Form.Label>
                    <Form.Select
                      name="experiance"
                      value={values.experiance}
                      onChange={handleChange}
                      className={`bg-transparent border-0 ${styles.contactinput}`}>
                      <option value="">Select experience</option>

                      {contact_form_data.workexp_options.map((itms, inx) => (
                        <option value={itms.value} key={inx}>
                          {itms.label}
                        </option>
                      ))}
                    </Form.Select>
                  </div>
                  <span className={styles.err}>{errors.experiance}</span>
                </Form.Group>

                <Form.Group className={styles.formgroup}>
                  <div className="d-md-flex d-block gap-3 align-items-center">
                    <Form.Label className="flexnone">
                      Preferred Domain
                    </Form.Label>
                    <Form.Select
                      name="preferred_domain"
                      value={values.preferred_domain}
                      onChange={handleChange}
                      className={`bg-transparent border-0 ${styles.contactinput}`}>
                      <option value="">Select domain</option>
                      {contact_form_data.preffdomain_options.map(
                        (itms, inx) => (
                          <option value={itms.value} key={inx}>
                            {itms.label}
                          </option>
                        )
                      )}
                    </Form.Select>
                  </div>
                  <span className={styles.err}>{errors.preferred_domain}</span>
                </Form.Group>

                {/* <Form.Group className={styles.formgroup}>
                  <div className="d-md-flex d-block gap-3 align-items-center">
                    <Form.Label className="flexnone">
                      Career Transition
                    </Form.Label>
                    <Form.Select
                      name="career_transition"
                      value={values.careertransition}
                      onChange={handleChange}
                      className={`bg-transparent border-0 ${styles.contactinput}`}
                    >
                      <option value="">Select option</option>
                      {contact_form_data.careertran_options.map((itms, inx) => (
                        <option value={itms.value} key={inx}>
                          {itms.label}
                        </option>
                      ))}
                    </Form.Select>
                  </div>
                  <span className={styles.err}>{errors.careertransition}</span>
                </Form.Group> */}

                <Form.Group className={styles.formgroup}>
                  <div className="d-md-flex d-block gap-3 align-items-center">
                    <Form.Label className="flexnone">Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={1}
                      name="message"
                      placeholder="Write your message here..."
                      className={`bg-transparent border-0 ${styles.contactinput}`}
                      value={values.message}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFieldValue(
                          "message",
                          e.target.value.replace(/^\s+/, "")
                        )
                      }
                    />
                  </div>
                  <span className={styles.err}>{errors.message}</span>
                </Form.Group>

                <Form.Group className="checkboxes d-flex flex-column gap-2">
                  {contact_form_data.checkboxes_data.map((itms, inx) => {
                    const checkboxId = `checkbox-${inx}`;

                    return (
                      <div
                        className="d-flex gap-2 align-items-center"
                        key={checkboxId}>
                        <Form.Check.Input
                          type="checkbox"
                          id={checkboxId}
                          name="preferred_contact_methods"
                          value={`${inx + 1}. ${itms.title}`}
                          checked={values.preferred_contact_methods.includes(
                            `${inx + 1}. ${itms.title}`
                          )}
                          onChange={handleChange}
                        />
                        <Form.Check.Label htmlFor={checkboxId}>
                          {itms.title}
                        </Form.Check.Label>
                      </div>
                    );
                  })}

                  {touched.preferred_contact_methods &&
                    errors.preferred_contact_methods && (
                      <span className={styles.err}>
                        {errors.preferred_contact_methods as string}
                      </span>
                    )}
                </Form.Group>
              </div>

              <div className="px-3 px-md-0">
                <Button
                  type="submit"
                  className={`mt-3 w-100 ${styles.submitbtn} btnwhite btn  `}
                  variant=""
                  disabled={!otpDone}>
                  {isSubmitting ? "Sending..." : "Send"}
                </Button>
              </div>
            </Row>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default ContactForm;
