import React from "react";
import styles from "./referform.module.scss";
import {Button, Col, Container, Form, Row} from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import * as formik from "formik";
import * as yup from "yup";
import useAnimateSections from "@/hooks/ScrollAnimate";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
interface refformProps {
  image: string;
  heading: string;
  description: string;
  cta_text: string;
  cta_link: string;
  formheading: string;
  formshortdescription: string;
  years: yearsArr[];
  term_condition_checkone: string;
  term_condition_checktwo: string;
}
interface yearsArr {
  year: string;
}
const ReferFrom = ({
  image,
  heading,
  description,
  cta_text,
  cta_link,
  formheading,
  formshortdescription,
  years,
  term_condition_checktwo,
  term_condition_checkone,
}: refformProps) => {
  // gsap text loading animation
  const animations = [
    {
      selector: ".ref-form-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  const {Formik} = formik;

  // Validation patterns
  const emailPattern =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;
  const namePattern = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;

  // Validation schema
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
      .matches(phonePattern, "Number should be number and 10 digits")
      .required("Number is required"),
    friendsName: yup
      .string()
      .matches(namePattern, "Name must only contain letters and spaces")
      .required("Name is required"),
    friendMail: yup
      .string()
      .matches(emailPattern, "Invalid email format")
      .required("Email is required"),
    friendNum: yup
      .string()
      .matches(phonePattern, "Number should be number and 10 digits")
      .required("Number is required"),
    institueName: yup.string().required("Institute name is required"),
    programName: yup.string().required("Program name is required"),
    enrollmentno: yup.string().required("Enrollment no is required"),
    enrolyear: yup.string().required("Select enroll no is required"),
    terms: yup.boolean().oneOf([true], "Check terms and conditions"),
    wtsppoliciy: yup.boolean().oneOf([true], "Check whatsup promotions"),
  });

  const initialValuesData = {
    firstname: "",
    email: "",
    phone: "",
    enrolyear: "",
    enrollmentno: "",
    friendsName: "",
    friendMail: "",
    friendNum: "",
    institueName: "",
    programName: "",
    terms: false,
    wtsppoliciy: false,
  };

  const router = useRouter();
  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    const referralformData = values;
    try {
      const response = await fetch(`/api/submitlead`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          ...utmParams,
          ...referralformData,
          ...cleintInfo,
          formname: "Referral form",
          page_title: "Referral form",
        }),
      });

      const result = await response.json();
      if (result.status) {
        resetForm();
        router.push("/thank-you");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <section className="secPad">
      <Container className={styles.refForm}>
        <Row className="gy-5 g-md-0">
          <Col lg={4}>
            <div className={styles.refImg}>
              <Image
                src={image}
                alt="img"
                width={220}
                height={450}
                className="img-fluid w-100 object-fit-cover"
              />
              <div className={styles.refcontent}>
                <h4
                  className="raleway-ff ref-form-element"
                  dangerouslySetInnerHTML={{__html: heading}}></h4>
                <p className="raleway-ff fs-16 ref-form-element">
                  {description}
                </p>
                <div className="ref-form-element">
                  <Link href={cta_link} className="btnView">
                    {cta_text}
                  </Link>
                </div>
              </div>
            </div>
          </Col>
          <Col lg={8}>
            <div className={styles.formheadings}>
              <h4 className="fw-semibold ref-form-element">{formheading}</h4>
              <p className="ref-form-element">{formshortdescription}</p>
              <div className={styles.hr_line}></div>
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
                      {/* Name Field */}
                      <Form.Group as={Col} md={4}>
                        <Form.Label>Your Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Brian Clark"
                          name="firstname"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.firstname}
                          onChange={handleChange}
                        />
                        {errors.firstname && (
                          <span className={styles.err}>{errors.firstname}</span>
                        )}
                      </Form.Group>

                      {/* Email Field */}
                      <Form.Group as={Col} md={4}>
                        <Form.Label>Your mail</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="example@email.com"
                          name="email"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.email}
                          onChange={handleChange}
                        />
                        {errors.email && (
                          <span className={styles.err}>{errors.email}</span>
                        )}
                      </Form.Group>

                      {/* Phone Number Field */}
                      <Form.Group as={Col} md={4}>
                        <Form.Label>Your Phone</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="9876543210"
                          name="phone"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.phone}
                          onChange={handleChange}
                        />
                        {errors.phone && (
                          <span className={styles.err}>{errors.phone}</span>
                        )}
                      </Form.Group>

                      {/* Enrollment Number */}
                      <Form.Group as={Col} md={6} className="col-6">
                        <Form.Label>Enrollment No.</Form.Label>
                        <Form.Control
                          type="number"
                          placeholder="12345"
                          name="enrollmentno"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.enrollmentno}
                          onChange={handleChange}
                        />
                        {errors.enrollmentno && (
                          <span className={styles.err}>
                            {errors.enrollmentno}
                          </span>
                        )}
                      </Form.Group>

                      {/* Select Dropdown */}
                      <div className={`col-md-6 ${styles.select_domain} col-6`}>
                        <Form.Label>Enrollment Year</Form.Label>
                        <Form.Select
                          className={styles.select_category}
                          aria-label="Select Enrollment Year"
                          name="enrolyear"
                          value={values.enrolyear}
                          onChange={handleChange}>
                          <option value="">Select a category</option>
                          {years.map((y, i) => (
                            <option key={i} value={`${y.year}`}>
                              {y.year}
                            </option>
                          ))}
                        </Form.Select>
                        {errors.enrolyear && (
                          <span className={styles.err}>{errors.enrolyear}</span>
                        )}
                      </div>

                      {/* Name Field */}
                      <Form.Group as={Col} md={4}>
                        <Form.Label>Friend Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Brian Clark"
                          name="friendsName"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.friendsName}
                          onChange={handleChange}
                        />
                        {errors.friendsName && (
                          <span className={styles.err}>
                            {errors.friendsName}
                          </span>
                        )}
                      </Form.Group>

                      {/* Email Field */}
                      <Form.Group as={Col} md={4}>
                        <Form.Label>Friend mail</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="example@email.com"
                          name="friendMail"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.friendMail}
                          onChange={handleChange}
                        />
                        {errors.friendMail && (
                          <span className={styles.err}>
                            {errors.friendMail}
                          </span>
                        )}
                      </Form.Group>

                      {/* Phone Number Field */}
                      <Form.Group as={Col} md={4}>
                        <Form.Label>Friend Phone</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="9876543210"
                          name="friendNum"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.friendNum}
                          onChange={handleChange}
                        />
                        {errors.friendNum && (
                          <span className={styles.err}>{errors.friendNum}</span>
                        )}
                      </Form.Group>
                      {/* Institute Name Field */}
                      <Form.Group as={Col} md={6} className="col-6">
                        <Form.Label>Institute Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Institute Name"
                          name="institueName"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.institueName}
                          onChange={handleChange}
                        />
                        {errors.institueName && (
                          <span className={styles.err}>
                            {errors.institueName}
                          </span>
                        )}
                      </Form.Group>

                      {/* Program Name Number */}
                      <Form.Group as={Col} md={6} className="col-6">
                        <Form.Label>Program Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Program Name"
                          name="programName"
                          className={`bg-transparent ${styles.contactinput}`}
                          value={values.programName}
                          onChange={handleChange}
                        />
                        {errors.programName && (
                          <span className={styles.err}>
                            {errors.programName}
                          </span>
                        )}
                      </Form.Group>
                      <Form.Group>
                        <div
                          className={`d-flex gap-3 align-items-center ${styles.checkboxes}`}>
                          <Form.Check
                            type="checkbox"
                            name="terms"
                            id="consent"
                            className={`bg-transparent mt-0 d-flex aling-items-center justify-content-center`}
                            checked={values.terms}
                            onChange={() =>
                              setFieldValue("terms", !values.terms)
                            }
                          />
                          <Form.Label
                            htmlFor="consent"
                            className={`mb-0 ${styles.temrs}`}>
                            {term_condition_checkone}
                          </Form.Label>
                        </div>

                        <span className={styles.err}>{errors.terms}</span>
                      </Form.Group>
                      <Form.Group>
                        <div
                          className={`d-flex gap-3 align-items-center ${styles.checkboxes}`}>
                          <Form.Check
                            type="checkbox"
                            name="wtsppoliciy"
                            id="wtsppoliciy"
                            className={`bg-transparent mt-0 d-flex aling-items-center justify-content-center`}
                            checked={values.wtsppoliciy}
                            onChange={() =>
                              setFieldValue("wtsppoliciy", !values.wtsppoliciy)
                            }
                          />
                          <Form.Label
                            htmlFor="wtsppoliciy"
                            className={`mb-0 ${styles.temrs}`}>
                            {term_condition_checktwo}
                          </Form.Label>
                        </div>

                        <span className={styles.err}>{errors.wtsppoliciy}</span>
                      </Form.Group>
                      {/* Submit Button */}
                      <div className="col-md-4 mx-auto text-center">
                        <Button
                          type="submit"
                          className={`btnView border-0 d-inline-block pointer mt-4 text-center ${styles.submitbtn}`}>
                          {isSubmitting ? "Submitting" : "Submit Referral"}
                        </Button>
                      </div>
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

export default ReferFrom;
