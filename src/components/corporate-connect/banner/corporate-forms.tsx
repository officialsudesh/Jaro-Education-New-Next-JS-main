import {useState} from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Image from "next/image";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import * as yup from "yup";
// import Banner from "../../../../public/images/corporate-banner.png";
import styles from "./corporateForm.module.scss";
import {Field} from "formik";
import {corporate_formData} from "@/type/corporateinterface";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";

const FormExample: React.FC<{corporate_formData: corporate_formData}> = ({
  corporate_formData,
}) => {
  // console.log(corporate_formData, "corporate_formData");
  const {executeRecaptcha} = useRecaptcha();

  const checkboxes = corporate_formData.checkboxes_data;
  const {Formik} = formik;
  const [showExtraFields, setShowExtraFields] = useState(false);

  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;

  const schema = yup.object().shape({
    firstname: yup
      .string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required(" Please enter first name"),
    lastname: yup
      .string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required(" Please enter last name"),
    phone: yup
      .string()
      .matches(phonePattern, "Must be at least 10 digits")
      .required(" Please enter phone number"),
    email: yup
      .string()
      .email("Invalid email format")
      .required(" Please enter email"),
    companyname: yup
      .string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required(" Please enter comapny name"),
    designation: yup
      .string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required(" Please enter degination"),
    message: yup
      .string()
      .matches(namePattern, "name must only contain letters and spaces")
      .required(" Please enter message"),
    country: yup.string().required(" please select a country"),
    city: yup.string().required(" please select a city"),
    programtype: yup.string().required(" Please select a program"),
    terms_0: yup.boolean().required(" Please accept the terms."),
    terms_1: yup.boolean().required(" Please accept the consent."),
    terms_2: yup.boolean().required(" Please accept the offer."),
  });

  const initialValuesData = {
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    companyname: "",
    designation: "",
    message: "",
    country: "",
    city: "",
    programtype: "",
    terms_0: "",
    terms_1: "",
    terms_2: "",
  };
  const router = useRouter();
  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    const formdata = values;
    // console.log("frm data");
    try {
      if (!executeRecaptcha) return;
      const rectoken = await executeRecaptcha("assistanceform");
      if (!rectoken) console.log("reCAPTCHA failed, try again.");
      const response = await fetch(`/api/submitlead`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          ...utmParams,
          ...formdata,
          ...cleintInfo,
          formname: "corporate relationship form",
          page_title: "corporate relationship form",
          ...{utm_source: "b2b"},
          recaptcha: rectoken,
        }),
      });

      const result = await response.json();
      setTimeout(() => {
        if (result.status === "success") {
          router.push("/thank-you");
          resetForm();
        }
      }, 500);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleFocus = () => {
    setShowExtraFields(true);
  };

  return (
    <Formik
      validationSchema={schema}
      onSubmit={handleSubmited}
      initialValues={initialValuesData}>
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
          className={`position-relative mt-md-0 pt-md-0 mt-0 pt-0 ${
            showExtraFields ? styles.expand : styles.unexpand
          }`}
          id="next-section">
          <Image
            className={`${styles.corporate_banner_image} bg_banner_900 w-100 d-lg-block`}
            src={corporate_formData.bg_image}
            alt="Jaro Education"
            width={600}
            height={600}
          />
          <div className={`${styles.corporate_banner_form} `}>
            <Form noValidate onSubmit={handleSubmit}>
              <p className="fs-20 my-0 mb-3">{corporate_formData.title}</p>
              <Row className="mb-3">
                <Form.Group as={Col} md="6" className="position-relative mb-3">
                  <Form.Control
                    type="text"
                    placeholder="First Name*"
                    name="firstname"
                    value={values.firstname}
                    isValid={touched.firstname && !errors.firstname}
                    className={`${styles.form_control}`}
                    onClick={handleFocus}
                    autoComplete="off"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "firstname",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                  />
                  <span className="err">{errors.firstname}</span>
                </Form.Group>
                <Form.Group as={Col} md="6" className="position-relative mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Last Name"
                    name="lastname"
                    value={values.lastname}
                    isValid={touched.lastname && !errors.lastname}
                    className={`${styles.form_control}`}
                    onClick={handleFocus}
                    autoComplete="off"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "lastname",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                  />
                  <span className="err">{errors.lastname}</span>
                </Form.Group>
                <Form.Group as={Col} md="6" className="position-relative mb-3">
                  <Form.Control
                    type="number"
                    placeholder="Phone Number*"
                    name="phone"
                    value={values.phone}
                    isValid={touched.phone && !errors.phone}
                    className={`${styles.form_control}`}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue("phone", e.target.value.replace(/^\s+/, ""))
                    }
                    // onChange={handleChange}
                  />
                  <span className="err">{errors.phone}</span>
                </Form.Group>
                <Form.Group as={Col} md="6" className="position-relative mb-3">
                  <Form.Control
                    type="email"
                    placeholder="Work Email*"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    isValid={touched.email && !errors.email}
                    className={`${styles.form_control}`}
                    onKeyDown={(e) => {
                      if (e.key === " ") {
                        e.preventDefault();
                      }
                    }}
                  />
                  <span className="err">{errors.email}</span>
                </Form.Group>
                <Form.Group as={Col} md="6" className="position-relative mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Company Name*"
                    name="companyname"
                    value={values.companyname}
                    // onChange={handleChange}
                    isValid={touched.companyname && !errors.companyname}
                    className={`${styles.form_control}`}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "companyname",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                  />
                  <span className="err">{errors.companyname}</span>
                </Form.Group>
                <Form.Group as={Col} md="6" className="position-relative mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Designation*"
                    name="designation"
                    value={values.designation}
                    isValid={touched.designation && !errors.designation}
                    className={`${styles.form_control}`}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "designation",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                  />
                  <span className="err">{errors.designation}</span>
                </Form.Group>
                <Form.Group
                  as={Col}
                  md="6"
                  className="position-relative mb-3 select_domain">
                  <Form.Select
                    className={`select_category form-control ${
                      touched.country && errors.country
                        ? "invalid"
                        : values.country
                        ? "valid"
                        : ""
                    }`}
                    name="country"
                    id="country"
                    value={values.country}
                    onChange={handleChange}
                    required>
                    <option value="">select country</option>

                    {corporate_formData.dropdown_data.country_options.map(
                      (option, index) => (
                        <option key={index} value={option.value}>
                          {option.label}
                        </option>
                      )
                    )}
                  </Form.Select>
                  <span className="err">{errors.country}</span>
                </Form.Group>
                <Form.Group
                  as={Col}
                  md="6"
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
                    onChange={handleChange}
                    required>
                    <option value="">Select city</option>
                    {corporate_formData.dropdown_data.city_options.map(
                      (option, index) => (
                        <option key={index} value={option.value}>
                          {option.label}
                        </option>
                      )
                    )}
                  </Form.Select>
                  <span className="err">{errors.city}</span>{" "}
                </Form.Group>
                <Form.Group
                  as={Col}
                  md="12"
                  className="position-relative mb-3 select_domain">
                  <Form.Select
                    className={`select_category form-control ${
                      touched.programtype && errors.programtype
                        ? "invalid"
                        : values.programtype
                        ? "valid"
                        : ""
                    }`}
                    value={values.programtype}
                    onChange={handleChange}
                    name="programtype"
                    id="programtype"
                    required>
                    <option value={""}>select programm type</option>
                    {corporate_formData.dropdown_data.program_options.map(
                      (option, index) => (
                        <option key={index} value={option.value}>
                          {option.label}
                        </option>
                      )
                    )}
                  </Form.Select>
                  <span className="err">{errors.programtype}</span>{" "}
                </Form.Group>
                <Form.Group as={Col} md="12" className="position-relative mb-3">
                  <Form.Control
                    rows={1}
                    as="textarea"
                    placeholder="Message"
                    name="message"
                    value={values.message}
                    isValid={touched.message && !errors.message}
                    className={`${styles.form_control}`}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFieldValue(
                        "message",
                        e.target.value.replace(/^\s+/, "")
                      )
                    }
                    // onChange={handleChange}
                  />
                  <span className="err">{errors.message}</span>
                </Form.Group>
                {checkboxes.map((checkbox, index) => (
                  <Col md={12} key={index}>
                    <div className={`${styles.formCheck} form-check mb-2 px-0`}>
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
                  className="btnView pointer border-0 d-inline-flex">
                  {isSubmitting ? "Connecting..." : "Connect with us"}
                </Button>
              </div>
            </Form>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default FormExample;
