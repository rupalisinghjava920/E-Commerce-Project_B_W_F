


import { useState } from "react";
import { Container, Row, Col, Card, Form, FormGroup, Input, Label, Button } from "reactstrap";
import api from "../api/axiosConfig";

export default function ResetPassword() {

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [email] = useState(localStorage.getItem("email") || "");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const reset = async (e) => {
    e.preventDefault();

    if (!password) {
      setMessage("Password required ");
      setIsError(true);
      return;
    }

    try {
      setLoading(true);

      await api.post("/reset-password", {
        email: email,
        password: password
      });

      setMessage("Password Updated Successfully ");
      setIsError(false);

    } catch (error) {
      console.log(error);
      setMessage("Error updating password ");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "80vh",
      background: "#f5f7fb",
      display: "flex",
      alignItems: "center"
    }}>
      <Container>
        <Row className="justify-content-center">

          <Col md={5} xs={5}>

            <Card className="p-4 shadow" style={{ borderRadius: "12px" }}>

              <h3 className="text-center mb-2" style={{ fontWeight: "600" }}>
                Reset Password
              </h3>

              <Form onSubmit={reset}>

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
                  <Label style={{ fontWeight: "500" }}>New Password</Label>
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </FormGroup>

                <Button
                  color="primary"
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
                  {loading ? "Updating..." : "Reset Password"}
                </Button>

              </Form>

              <p className="text-center mt-3 text-muted" style={{ fontSize: "13px" }}>
                Enter your registered email 
              </p>

            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}