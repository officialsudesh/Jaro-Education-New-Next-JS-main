import {useEffect, useState, memo, useRef} from "react";
import Image from "next/image";
import {Col, Row, Button, Form} from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import {Formik} from "formik";
import * as yup from "yup";
import {useClientInfo} from "@/hooks/useClientInfo";
import {useStoredUtmParams} from "@/hooks/useStoredUtmParams";

interface waitlist {
  list_heading: string;
  description_wait_list: string;
  logo_image: string;
  checkbox: string;
}

interface WaitListModalProps {
  show: boolean;
  handleClose: () => void;
  onFormSubmit: (status: boolean) => void;
}
const WaitListModal = ({
  show,
  handleClose,
  onFormSubmit,
}: WaitListModalProps) => {
  const initialValuesData = {
    firstname: "",
    phone: "",
    terms: false,
  };
  const [waitListData, setWaitList] = useState<waitlist>();

  useEffect(() => {
    if (!show) return;

    const fetchWaitListData = async () => {
      try {
        const res = await fetch(`/api/waitlist-api`, {method: "POST"});
        const response = await res.json();
        setWaitList(response.data.waitlist);
      } catch (error) {
        console.error(error);
      }
    };

    fetchWaitListData();
  }, [show]);

  const namePattern = /^\s*[A-Za-z]+(?:\s[A-Za-z]+)*\s*$/;
  const phonePattern = /^[0-9]{10}$/;

  const schema = yup.object().shape({
    firstname: yup
      .string()
      .matches(namePattern, "Please enter correct name")
      .required("Please enter full name"),
    phone: yup
      .string()
      .matches(phonePattern, "Please enter valid phone number")
      .required("Please enter phone number"),
    terms: yup
      .boolean()
      .oneOf([true], "You must agree to receive WhatsApp updates")
      .required("You must agree to receive WhatsApp updates"),
  });

  const cleintInfo = useClientInfo();
  const utmParams = useStoredUtmParams();

  const handleSubmited = async (
    values: typeof initialValuesData,
    {resetForm}: {resetForm: () => void}
  ) => {
    const formdata = values;

    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_FORM_API_URL}wp-json/contact-form-7/v1/contact-forms/19029/feedback`,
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
            formname: "wait list form",
            email: "waitlist@gmail.com",
            page_title: "wait list form",
          }),
        }
      );

      const result = await response.json();
      console.log("Response from server:", result);
      // alert("Form submitted successfully!");
      onFormSubmit(true);
      resetForm();
    } catch (error) {
      onFormSubmit(false);
      console.error("Error submitting form:", error);
      // alert("Error submitting form. Please try again.");
    }
  };

  return (
    <>
      <Modal
        className="trendingModal"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        backdropClassName="waitlist-backdrop"
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        show={show}>
        <Modal.Header
          className="border-0 p-0 m-0 position-relative"
          closeButton></Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <h3>{waitListData?.list_heading}</h3>
              <p className="my-3 pb-md-3">
                {waitListData?.description_wait_list}
              </p>
              <Formik
                validationSchema={schema}
                onSubmit={handleSubmited}
                initialValues={initialValuesData}>
                {({
                  handleSubmit,
                  handleChange,
                  setFieldValue,
                  values,
                  errors,
                  isSubmitting,
                }) => (
                  <Form noValidate onSubmit={handleSubmit}>
                    <Form.Group controlId="validationFormik01" className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        name="firstname"
                        value={values.firstname}
                        isInvalid={!!errors.firstname}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue(
                            "firstname",
                            e.target.value.replace(/^\s+/, "")
                          )
                        }
                        // onChange={handleChange}
                      />
                      <span className="err mt-2">{errors.firstname}</span>
                    </Form.Group>

                    <Form.Group controlId="validationFormik02" className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="Phone Number"
                        name="phone"
                        value={values.phone}
                        isInvalid={!!errors.phone}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue(
                            "phone",
                            e.target.value.replace(/^\s+/, "")
                          )
                        }
                        // onChange={handleChange}
                      />
                      <span className="err mt-2">{errors.phone}</span>
                    </Form.Group>

                    <Form.Group className="mb-3 pb-md-2">
                      <Form.Check
                        required
                        name="terms"
                        label={waitListData?.checkbox}
                        onChange={handleChange}
                        isInvalid={!!errors.terms}
                        id="validationFormik001"
                        className={errors.terms ? "is-invalid" : ""}
                      />
                      <span className="err mt-2">{errors.terms}</span>
                    </Form.Group>

                    <Button
                      type="submit"
                      className="border-0 btnView w-100"
                      variant="">
                      {isSubmitting ? "Submitting..." : "Join the Waitlist"}
                    </Button>
                  </Form>
                )}
              </Formik>
            </Col>
            <Col md={6}>
              <figure className="d-md-block d-none">
                {waitListData?.logo_image && (
                  <Image
                    className="w-100 h-100"
                    src={waitListData?.logo_image}
                    alt={"wishlistimage"}
                    width={300}
                    height={300}
                  />
                )}
              </figure>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default memo(WaitListModal);
