import React, {useState} from "react";
import {Formik} from "formik";
import {Form, Row, Col, Button} from "react-bootstrap";
import * as yup from "yup";
import {useRouter} from "next/router";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";
import {useRecaptcha} from "@/hooks/useRecaptcha";

const Register = () => {
  const {executeRecaptcha} = useRecaptcha();
  const namePattern = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
  const phonePattern = /^[0-9]{10}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|org|net)$/;

  const schema = yup.object().shape({
    candidate: yup.string().required("Please enter candidate ID"),
    firstname: yup
      .string()
      .matches(namePattern, "Name must only contain letters and spaces")
      .required("Please enter first name"),
    lastname: yup
      .string()
      .matches(namePattern, "Name must only contain letters and spaces")
      .required("Please enter last name"),
    email: yup
      .string()
      .matches(emailPattern, "Please enter a valid email")
      .required("Please enter your email"),
    country: yup.string().required("Please enter country"),
    phone: yup
      .string()
      .matches(phonePattern, "Mobile number must be 10 digits")
      .required("Please enter your phone number"),
  });

  const initialValuesData = {
    candidate: "",
    firstname: "",
    lastname: "",
    email: "",
    country: "",
    phone: "",
    recahptacha: "",
  };

  const router = useRouter();
  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    if (!executeRecaptcha) return;
    const rectoken = await executeRecaptcha("coursedetails_form");
    if (!rectoken) console.log("reCAPTCHA failed, try again.");

    const needformData = values;
    try {
      const response = await fetch(`/api/submitlead`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          ...utmParams,
          ...needformData,
          ...cleintInfo,
          recaptcha: rectoken,
          formname: "Login form",
          page_title: "Login form",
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
    <div>
      <Formik
        validationSchema={schema}
        initialValues={initialValuesData}
        onSubmit={handleSubmited}>
        {({
          handleSubmit,
          handleChange,
          setFieldValue,
          isSubmitting,
          values,
          touched,
          errors,
        }) => (
          <Form noValidate onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Form.Group as={Col} md="12" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Candidate ID"
                  name="candidate"
                  value={values.candidate}
                  isInvalid={touched.candidate && !!errors.candidate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFieldValue(
                      "candidate",
                      e.target.value.replace(/^\s+/, "")
                    )
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors.candidate}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="First Name"
                  name="firstname"
                  value={values.firstname}
                  isInvalid={touched.firstname && !!errors.firstname}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFieldValue(
                      "firstname",
                      e.target.value.replace(/^\s+/, "")
                    )
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors.firstname}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Last Name"
                  name="lastname"
                  value={values.lastname}
                  isInvalid={touched.lastname && !!errors.lastname}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFieldValue(
                      "lastname",
                      e.target.value.replace(/^\s+/, "")
                    )
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors.lastname}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Control
                  type="email"
                  placeholder="E-mail"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  isInvalid={touched.email && !!errors.email}
                  onKeyDown={(e) => {
                    if (e.key === " ") {
                      e.preventDefault();
                    }
                  }}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Country"
                  name="country"
                  value={values.country}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFieldValue("country", e.target.value.replace(/^\s+/, ""))
                  }
                  isInvalid={touched.country && !!errors.country}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.country}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group as={Col} md="12" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Phone"
                  name="phone"
                  value={values.phone}
                  isInvalid={touched.phone && !!errors.phone}
                  onChange={handleChange}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.phone}
                </Form.Control.Feedback>
              </Form.Group>
            </Row>

            <Button type="submit" className="btnView w-100">
              {isSubmitting ? "Submitting..." : "Register"}
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Register;
