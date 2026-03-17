import { useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {

    const [loginData, setLoginData] = useState({
        username: '',
        password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setLoginData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/CustomLoginView",
                loginData
            );

            const token = response.data;

            localStorage.setItem("token", token.token);

            toast.success("Login successful");

            navigate("/profile");

        } catch (error) {

            toast.error("Invalid username or password");

            console.log(error.response?.data);
        }
    };

    return (
        <Container className="vh-100 d-flex justify-content-center align-items-center">
            <Row className="w-100">
                <Col md={6} className="mx-auto mt-4 mb-4">

                    <h4 className="text-center">Login</h4>

                    <Form onSubmit={handleSubmit}>

                        <Row className="mb-3">
                            <Form.Group as={Col}>
                                <Form.Label>Username</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="username"
                                    placeholder="Enter username"
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Row>

                        <Row>
                            <Form.Group as={Col}>
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Row>

                        <Button className="mt-3 w-100" type="submit">
                            Login
                        </Button>

                        <Col className="mt-2 text-center">
                            If you don't have an account, <Link to="/register">Register</Link>
                        </Col>

                    </Form>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;