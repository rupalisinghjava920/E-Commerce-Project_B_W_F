
import { useState, useEffect } from "react";
import OrderSuccess from "./OrderSuccess";
import { Button, Input, Card, Container, Label, FormGroup } from "reactstrap";
import api from "../api/axiosConfig";

function Checkout() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [paymentMethod, setPaymentMethod] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [setOrderDetails] = useState({});
  const [upiId, setUpiId] = useState("");
  const [cashNote] = useState("");
  const [finalAmount, setFinalAmount] = useState(0);

  useEffect(() => {
    const storedAmount = localStorage.getItem("finalAmount");
    if (storedAmount) {
      console.log("Loaded Final Amount:", storedAmount);
      setFinalAmount(parseFloat(storedAmount));
    }
  }, []);

  const handlePlaceOrder = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    const payload = {
      userId: user.id,
      paymentMethod: paymentMethod,
      totalAmount: finalAmount,
      status: paymentMethod === "cod" ? "PENDING" : "PROCESSING",
      upiId: paymentMethod === "upi" ? upiId : null,
      cashNote: paymentMethod === "cod" ? cashNote : null,
    };

    try {
      const response = await api.post("/payment/save", payload);
      if (response.status === 200) {
        localStorage.removeItem("finalAmount");
        setOrderDetails(response.data);
        setShowSuccessModal(true);
      }
    } catch (error) {
      console.error("Error saving payment:", error);
    }
  };

  return (
    <div style={{ background: "#f1f3f6", minHeight: "100vh", padding: "30px 0" }}>
      <Container style={{ maxWidth: "500px" }}>

        {/* Heading */}
        <h3 className="mb-4 text-center" style={{ fontWeight: "600" }}>
          💳 Secure Checkout
        </h3>

        <Card
          className="p-4 shadow-sm"
          style={{
            borderRadius: "12px",
            border: "none",
            background: "#fff"
          }}
        >

          {/* Amount Section */}
          <div className="mb-4 text-center">
            <p style={{ color: "#6c757d", marginBottom: "5px" }}>
              Total Amount
            </p>
            <h2 style={{ color: "#28a745", fontWeight: "700" }}>
              ₹ {finalAmount.toFixed(2)}
            </h2>
          </div>

          {/* Payment Method */}
          <Label style={{ fontWeight: "500" }}>Select Payment Method</Label>
          <Input
            type="select"
            className="mt-2"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            style={{
              borderRadius: "8px",
              padding: "10px"
            }}
          >
            <option value="">-- Choose Payment --</option>
            <option value="cod">Cash on Delivery</option>
            <option value="upi">UPI</option>
            <option value="card">Credit/Debit Card</option>
          </Input>

          {/* UPI Section */}
          {paymentMethod === "upi" && (
            <FormGroup className="mt-4">
              <Label>Enter UPI ID</Label>
              <Input
                type="text"
                value={upiId}
                placeholder="example@upi"
                onChange={(e) => setUpiId(e.target.value)}
                style={{ borderRadius: "8px" }}
              />
              <div className="mt-2 text-success fw-bold">
                Pay ₹{finalAmount.toFixed(2)} via UPI
              </div>
            </FormGroup>
          )}

          {/* COD Section */}
          {paymentMethod === "cod" && (
            <FormGroup className="mt-4">
              <Label>Total Payment</Label>
              <Input
                type="text"
                value={`₹ ${finalAmount.toFixed(2)}`}
                readOnly
                style={{ borderRadius: "8px", background: "#f8f9fa" }}
              />
              <div className="mt-2 text-success fw-bold">
                Pay cash at delivery
              </div>
            </FormGroup>
          )}

          {/* Button */}
          <Button
            className="mt-4 w-100"
            style={{
              background: "#ff6f00",
              border: "none",
              padding: "12px",
              fontSize: "16px",
              fontWeight: "600",
              borderRadius: "8px"
            }}
            onClick={handlePlaceOrder}
          >
            Proceed to Payment →
          </Button>

        </Card>

        {/* Success Modal */}
        <OrderSuccess
          isOpen={showSuccessModal}
          toggle={() => setShowSuccessModal(false)}
        />

      </Container>
    </div>
  );
}

export default Checkout;
