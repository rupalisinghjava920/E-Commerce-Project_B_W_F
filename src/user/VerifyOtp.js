
import { useState } from "react";
import { Container, Row, Col, Card, Form, FormGroup, Input, Label, Button } from "reactstrap";
import api from "../api/axiosConfig";

export default function VerifyOtp() {

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);

    const verify = async (e) => {
        e.preventDefault();

        if (!email || !otp) {
            setMessage("Email and OTP required");
            setIsError(true);
            return;
        }

        try {
            setLoading(true);

            const res = await api.post("/verify-otp", {
                email: email,
                otp: otp
            });

            if (res.data === true) {
                setMessage("OTP Verified Successfully ✅");
                setIsError(false);

                localStorage.setItem("email", email);

                setTimeout(() => {
                    window.location.href = "/reset-password";
                }, 1500);

            } else {
                setMessage("Invalid OTP ");
                setIsError(true);
            }

        } catch (error) {
            console.log(error);
            setMessage("Server error ");
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ background: "#f5f7fb", minHeight: "100vh", display: "flex", alignItems: "center" }}>
            <Container>
                <Row className="justify-content-center">

                    <Col md={5} xs={5}>

                        <Card
                            className="p-5 border-0"
                            style={{
                                borderRadius: "10px",
                                backdropFilter: "blur(10px)",
                                background: "rgba(255, 255, 255, 0.95)",
                                boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                                transition: "0.3s ease"
                            }}
                        >
                            <h3 className="text-center mb-2" style={{ fontWeight: "600" }}>
                                Verify OTP
                            </h3>

                            <Form onSubmit={verify}>

                                {message && (
                                    <div style={{
                                        marginTop: "15px",
                                        padding: "10px",
                                        borderRadius: "10px",
                                        background: isError ? "#ffe5e5" : "#e6ffed",
                                        color: isError ? "#d8000c" : "#2e7d32",
                                        textAlign: "center",
                                        fontWeight: "500",
                                        fontSize: "14px"
                                    }}>
                                        {message}
                                    </div>
                                )}

                                <FormGroup className="mb-3">
                                    <Label style={{ fontWeight: "500" }}>Email Address</Label>
                                    <Input
                                        placeholder="Enter Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}

                                    />
                                </FormGroup>

                                <FormGroup className="mb-3">
                                    <Label style={{ fontWeight: "500" }}>OTP</Label>
                                    <Input
                                        placeholder="Enter OTP"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                    />
                                </FormGroup>

                                <Button
                                    color="success"
                                    type="submit"
                                    disabled={loading}
                                    className="w-100"
                                    style={{
                                        borderRadius: "10px",
                                        padding: "10px",
                                        fontWeight: "500",
                                        background: "linear-gradient(135deg, #667eea, #764ba2)",
                                        border: "none",
                                        transition: "0.3s"
                                    }}
                                >
                                    {loading ? "Verifying..." : "Verify OTP"}
                                </Button>

                            </Form>
                            {/* <div className="text-center mt-3">
                                <Link to="/reset-password" className="text-decoration-none">
                                    Reset Password
                                </Link>
                            </div> */}

                            <p className="text-center mt-3 text-muted" style={{ fontSize: "13px" }}>
                                Enter the OTP sent to your email
                            </p>

                        </Card>

                    </Col>

                </Row>
            </Container>
        </div>
    );
}