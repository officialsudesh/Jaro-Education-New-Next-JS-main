import React, { useState } from 'react';
import { Formik } from 'formik';
import { Form, Row, Col, Button } from 'react-bootstrap';
import * as yup from 'yup';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const schema = yup.object().shape({
    candidate: yup.string().required('Candidate ID is required'),
    password: yup.string().required('Password is required'),
  });

  return (
    <div>
      <Formik
        validationSchema={schema}
        onSubmit={(values) => console.log(values)}
        initialValues={{ 
          candidate: '', 
          password: '' 
        }}
      >
        {({ handleSubmit, handleChange, setFieldValue, values, touched, errors }) => (
          <Form noValidate onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Form.Group as={Col} md="12" className='mb-3' controlId="validationFormik01">
                <Form.Control
                  type="text"
                  placeholder='Candidate ID'
                  name="candidate"
                  value={values.candidate}
                  // onChange={handleChange}
                  isInvalid={touched.candidate && !!errors.candidate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFieldValue("candidate", e.target.value.replace(/^\s+/, ""))
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors.candidate}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md="12" className='mb-3' controlId="validationFormik02">
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  placeholder='Password'
                  name="password"
                  value={values.password}
                  // onChange={handleChange}
                  isInvalid={touched.password && !!errors.password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFieldValue("password", e.target.value.replace(/^\s+/, ""))
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <Form.Group>
                  <Form.Check
                    type="checkbox"
                    label="Show Password"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                  />
                </Form.Group>
                <a href="#">Forgot Password?</a>
              </div>
            </Row>
            <Button type="submit" className='btnView w-100'>Login</Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
