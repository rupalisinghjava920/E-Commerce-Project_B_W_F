
import { Button, Container, Form, FormGroup, Input, Label, Row, Col, Card } from 'reactstrap';
import { FaEnvelope, FaLock, FaFacebookF, FaTwitter, FaGoogle } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Login.css';
import api from '../api/axiosConfig';


function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",

    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData({
            ...formData,
            [id]: value,
        });
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please enter Email and Password");
            return;
        }

        try {
            const response = await api.post("/login", {
                email: formData.email,
                password: formData.password,
            });

            console.log("FULL RESPONSE:", response);
            // localStorage.setItem("user", JSON.stringify(response.data));
            const data = response.data;

            localStorage.setItem("user", JSON.stringify({
                id: data.id,
                email: data.email,
                role: data.authority   // 🔥 IMPORTANT
            }));

            if (!data) {
                alert("No data from backend");
                return;
            }

            // safe role
            const role =
                data?.authority ||
                data?.role ||
                data?.authorities?.[0]?.authority;

            console.log("ROLE:", role);

            if (!role) {
                alert("Role not found");
                return;
            }

            //  redirect
            if (role.includes("ADMIN")) {
                navigate("/admin/dashboard");
            } 
            else if (role.includes( "DELIVERY_BOY")) {
                navigate("/delivery_boy/order-delivereds");
            }
            else {
                navigate("/");
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Invalid credentials");
        }
    };

    return (
        <div className='input-text '>
            <Container style={{ width: '1200px', height: '400px' }}>

                <Row>
                    <Col md={6} className="text-center">
                        <img src='images/login1.jpg' alt='login1'
                            style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                        />
                    </Col>

                    <Col md={6}>
                        <Card className="p-5 shadow-sm" style={{ height: "460px", width: '400px' }}>
                            <h4 className='text-center mb-4' style={{ marginTop: "-25px" }}>🔐 Login</h4>
                            <Form onSubmit={handleLoginSubmit}>
                                <Row>

                                    <FormGroup>
                                        <Label for="email"><FaEnvelope style={{ marginRight: "5px" }} />Email</Label>
                                        <Input id="email" placeholder="Email-Id" type="email" value={formData.email} onChange={handleChange} className="custom-input" required />
                                    </FormGroup>

                                    <FormGroup>
                                        <Label for="password"><FaLock style={{ marginRight: "5px" }} />Password</Label>
                                        <Input id="password" placeholder="Enter the password" type="password" value={formData.password} onChange={handleChange} className="custom-input" required />
                                    </FormGroup>

                                </Row>

                                <div className="forgot-password">
                                    <Link to="/forgot-password" className="no-underline text-dark">Forgot password?</Link>
                                </div>

                                <Button color="primary" block type="submit">Login</Button>
                            </Form>


                            <div className='text-center mb-5'>
                                <p className="social-text p-2">Or Sign Up Using</p>
                                <Link to="/register" className='no-underline text-dark'> Create new account? Sign up</Link>
                                <div className="align-items-center p-2">
                                    <FaFacebookF className="social fb text-primary me-3" />
                                    <FaTwitter className="social tw text-primary me-3" />
                                    <FaGoogle className="social gl text-primary" />
                                </div>
                            </div>
                        </Card>

                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Login;
