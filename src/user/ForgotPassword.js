import { useState } from "react";
import { Container, Form, FormGroup, Input, Label, Row, Col, Card, Button } from "reactstrap";
import api from "../api/axiosConfig";

export default function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);
    const [loading, setLoading] = useState(false);

    const sendOtp = async (e) => {
        e.preventDefault();

        if (!email) {
            setMessage("Please enter your email");
            setIsError(true);
            return;
        }

        try {
            setLoading(true);

            await api.post("/send-otp", { email });

            setMessage("OTP sent to your email 📩");
            setIsError(false);

            localStorage.setItem("email", email);
            setTimeout(() => {
                window.location.href = "/verifyOtp";
            }, 1500);


        } catch (error) {
            setMessage("Failed to send OTP ");
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "80vh",
            // background: "linear-gradient(135deg, #667eea, #764ba2)",
            display: "flex",
            alignItems: "center"
        }}>
            <Container>
                <Row className="justify-content-center">
                    <Col md={4}>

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
                                Forgot Password
                            </h3>

                            <p className="text-center text-muted mb-4" style={{ fontSize: "13px" }}>
                                Enter your email to receive OTP
                            </p>

                            <Form onSubmit={sendOtp}>

                                <FormGroup className="mb-3">
                                    <Label style={{ fontWeight: "500" }}>Email Address</Label>
                                    <Input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        // style={{
                                        //     borderRadius: "10px",
                                        //     padding: "10px",
                                        //     border: "1px solid #ddd",
                                        //     boxShadow: "none"
                                        // }}
                                    />
                                </FormGroup>

                                <Button
                                    type="submit"
                                    className="w-100 mt-2"
                                    disabled={loading}
                                    style={{
                                        borderRadius: "10px",
                                        padding: "10px",
                                        fontWeight: "500",
                                        background: "linear-gradient(135deg, #667eea, #764ba2)",
                                        border: "none",
                                        transition: "0.3s"
                                    }}
                                >
                                    {loading ? "Sending..." : "Send OTP"}
                                </Button>

                            </Form>

                            {/* Message */}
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

                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}