import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { Formik } from "formik";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {

    const navigate = useNavigate();

    const schema = yup.object({
        username: yup.string().required("Enter full name"),
        email: yup.string().email("Invalid email").required("Enter email"),
        password: yup.string().required("Enter password"),
    });

    const handleSubmit = async (values, { resetForm }) => {
        try {

            const response = await axios.post("http://127.0.0.1:8000/RegisterView", {
                username: values.username,
                email: values.email,
                password: values.password,
                is_admin: false,
                is_customer: true,
            });

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
            }

            toast.success("Successfully registered");
            resetForm();
            navigate("/");

        } catch (error) {

            console.log("FULL ERROR:", error.response?.data);

            const message =
                error.response?.data?.username?.[0] ||
                error.response?.data?.email?.[0] ||
                "Registration failed";

            toast.error(message);
        }
    };

    return (
        <Container fluid className="vh-100 d-flex justify-content-center align-items-center">
            <Row className="w-100">
                <Col md={4} className="mx-auto">

                    <h4 className="mb-4 text-center">Register</h4>

                    <Formik
                        initialValues={{
                            username: "",
                            email: "",
                            password: "",
                        }}
                        validationSchema={schema}
                        onSubmit={handleSubmit}
                    >
                        {({ handleSubmit, handleChange, values, errors, touched, isSubmitting }) => (
                            <Form noValidate onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="username"
                                        value={values.username}
                                        onChange={handleChange}
                                        isInvalid={touched.username && errors.username}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.username}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={values.email}
                                        onChange={handleChange}
                                        isInvalid={touched.email && errors.email}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.email}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        value={values.password}
                                        onChange={handleChange}
                                        isInvalid={touched.password && errors.password}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.password}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Button
                                    type="submit"
                                    className="w-100"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Registering..." : "Register"}
                                </Button>

                            </Form>
                        )}
                    </Formik>

                </Col>
            </Row>
        </Container>
    );
};

export default Register;