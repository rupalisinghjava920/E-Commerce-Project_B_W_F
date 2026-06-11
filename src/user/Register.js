

import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button, Container, Form, FormGroup, Input, Label, Row, Col, Card } from 'reactstrap';
import './Login.css';

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        phoneNo: "",
        termsAccepted: false,
        authorities: [{ authority: "" }]
    });

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [id]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (!formData.termsAccepted) {
        alert("You must accept the terms and conditions!");
        return;
    }

    try {
        // assign fetch result to a variable
        const response = await fetch("http://localhost:8080/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            navigate('/login'); 
        }
    } catch (error) {
        console.error("Error during registration", error);
        alert("An error occurred during registration.");
    }
};


    return (
        <div className='input-text'>
            <Container style={{ width: '1200px', height: 'auto' }}>
                <Row >
                    <Col md={6} className="text-center">
                        <img src='images/register1.jpg' alt='register1'
                            style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                        />
                    </Col>
                    <Col md={6}>
                        <Card className="p-5 shadow-sm" >
                            <h4 className='text-center mb-4' style={{ marginTop: "-25px" }}>📝 Register</h4>
                            <Form onSubmit={handleSubmit}>
                                <Row>
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label for="name">Name</Label>
                                            <Input id="name" value={formData.name} onChange={handleChange} type="text" className="custom-input" required />
                                        </FormGroup>
                                    </Col>
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label for="email">Email</Label>
                                            <Input id="email" value={formData.email} onChange={handleChange} type="email" className="custom-input" required />
                                        </FormGroup>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label for="password">Password</Label>
                                            <Input id="password" value={formData.password} onChange={handleChange} type="password" className="custom-input" required />
                                        </FormGroup>
                                    </Col>

                                    <Col md={6}>
                                        <FormGroup>
                                            <Label for="confirmPassword">Confirm Password</Label>
                                            <Input id="confirmPassword" value={formData.confirmPassword} onChange={handleChange} type="password" className="custom-input" required />
                                        </FormGroup>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label for="phoneNo">Phone number</Label>
                                            <Input id="phoneNo" value={formData.phoneNo} onChange={handleChange} type="number" className="custom-input" required />
                                        </FormGroup>
                                    </Col>
                
                                </Row>

                                {/* <Row className="mb-3">
                                    <Label>Gender</Label>
                                    <Col md={6}>
                                        <FormGroup check>
                                            <Input name="gender" type="radio" value="male" checked={formData.gender === "male"} onChange={handleGenderChange} id="genderMale" className="custom-input" required />
                                            <Label check for="genderMale">Male</Label>
                                        </FormGroup>
                                    </Col>
                                    <Col md={6}>
                                        <FormGroup check>
                                            <Input name="gender" type="radio" value="female" checked={formData.gender === "female"} onChange={handleGenderChange} id="genderFemale" className="custom-input" required />
                                            <Label check for="genderFemale">Female</Label>
                                        </FormGroup>
                                    </Col>
                                </Row> */}

                                <FormGroup check className="mb-3">
                                    <Input id="termsAccepted" type="checkbox" checked={formData.termsAccepted} onChange={handleChange} className="custom-input" required />
                                    <Label check for="termsAccepted">I agree to terms and conditions.</Label>
                                    <Link to="/login" className='no-underline text-dark'> Already have an account? Login</Link>
                                </FormGroup>

                                <Button color="primary" block type="submit">Sign up</Button>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Register;

