

import api from "../api/axiosConfig";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container, Card, CardBody, CardTitle, CardText,
  Button, Input, Row, Col
} from "reactstrap";

function Order() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const [user, setUser] = useState(storedUser);
  const [quantities, setQuantities] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState(user.address || "");
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [newPhone, setNewPhone] = useState(user.phoneNo || "");
  const [product, setProduct] = useState([]);

  const totalAmount = product.reduce((acc, item) => {
    const price = parseFloat(item?.product?.totalAmount || 0);
    const qty = quantities[item.product.productId] || 1;
    return acc + price * qty;
  }, 0);


  useEffect(() => {
    const cartOrder = JSON.parse(localStorage.getItem("cartOrder"));
    const buyNowProduct = JSON.parse(localStorage.getItem("buyNowProduct"));

    if (Array.isArray(cartOrder) && cartOrder.length > 0) {
      setProduct(cartOrder);
    }
    else if (buyNowProduct) {

      //  CASE 1: From Cart
      if (buyNowProduct.product) {
        setProduct([
          {
            product: buyNowProduct.product,
            quantity: buyNowProduct.quantity || 1
          }
        ]);
      }
      //  CASE 2: From Product Detail
      else {
        setProduct([
          {
            product: buyNowProduct,
            quantity: 1
          }
        ]);
      }
    }
    else {
      setProduct([]);
    }
  }, []);



  useEffect(() => {
    const initialQuantities = {};
    product.forEach((item) => {
      initialQuantities[item.product.productId] = item.quantity || 1;
    });
    setQuantities(initialQuantities);
  }, [product]);

  const handleIncrement = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: prev[productId] + 1,
    }));
  };

  const handleDecrement = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: prev[productId] > 1 ? prev[productId] - 1 : 1,
    }));
  };

  const handlePlaceOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    try {

      if (!user?.id) {
        alert("User not found, please login again");
        return;
      }
      const payload = product.map((item) => ({
        userId: user.id,
        productId: item.product.productId,
        quantity: quantities[item.product.productId] || 1,
        address: user.address,
        phone: user.phoneNo,
        status: "PENDING",
      }));
      console.log("ORDER PAYLOAD 👉", payload);

      const response = await api.post("/orders/place", payload);
      if (response.status === 200) {
        localStorage.setItem("finalAmount", totalAmount.toFixed(2));
        navigate("/checkout");
      }
    } catch (error) {
      console.error("ORDER ERROR 👉", error.response?.data);
      setSuccessMessage("Order failed.");
    }
  };

  const handleSaveAddress = () => {
    const updatedUser = { ...user, address: newAddress };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setIsEditingAddress(false);
  };

  const handleSavePhone = () => {
    const updatedUser = { ...user, phoneNo: newPhone };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setIsEditingPhone(false);
  };

  if (!product || product.length === 0) {
    return <h2 className="text-center mt-5">Your cart is empty</h2>;
  }

  return (
    <div className="bg-light mt-3">
      <Container className="mt-5">
        <Row className="gy-4">
          <Col md={7}>
            {/* Address and Phone Section */}
            <Card className="align-items-start mb-4 w-100">
              <CardText className="ms-3 p-4" style={{ width: "550px" }}>
                <strong>Delivery To:</strong>
                {isEditingAddress ? (
                  <>
                    <Input type="text" value={newAddress} onChange={(e) => setNewAddress(e.target.value)}
                      style={{ width: '50%', display: 'inline-block', marginLeft: "20px" }} />
                    <Button color="light" onClick={handleSaveAddress} style={{ marginLeft: "50px" }}>Save</Button>
                  </>
                ) : (
                  <>
                    {" "} {user?.address || "No address"}
                    <Button color="link"
                      className="text-dark text-decoration-none" onClick={() => setIsEditingAddress(true)}>Change</Button>
                  </>
                )}
              </CardText>

              <CardText className="mb-4 ms-3 p-3" style={{ width: "550px" }}>
                <strong>Phone No:</strong>
                {isEditingPhone ? (
                  <>
                    <Input type="text" value={newPhone} onChange={(e) => setNewPhone(e.target.value)}
                      style={{ width: '50%', display: 'inline-block', marginLeft: '10px' }} />
                    <Button color="light" onClick={handleSavePhone} style={{ marginLeft: "50px" }}>Save</Button>
                  </>
                ) : (
                  <>
                    {" "}{user?.phoneNo || "No phone"}
                    <Button color="link"
                      className="text-dark text-decoration-none" onClick={() => setIsEditingPhone(true)}>Change</Button>
                  </>
                )}
              </CardText>
            </Card>

            {/* Product Cards */}
            {/* <Card className="p-3" style={{ width: "650px" }}> */}
            <Card className="p-3 w-100">
              <CardBody>
                <Row className="gy-4">
                  {product.map((item, index) => (
                    <Col xs="12" key={index}>
                      <Card className="p-3">
                        <Row className="align-items-center">
                          <Col xs="12" md="5" className="p-5">
                            <img
                              alt={item.product.name}
                              src={`http://localhost:8080/uploads/${item.product.image1}`}
                              className="img-fluid"
                              style={{
                                width: "100%",
                                height: "200px",
                                objectFit: "contain"
                              }}
                            />
                          </Col>

                          <Col xs="12" md="7">
                            <CardTitle tag="h4">{item.product.name}</CardTitle>
                            <CardText>{item.product.description}</CardText>
                            <CardText>
                              <strong>Total Price:</strong> ₹{item.product.totalAmount} &nbsp;
                              <span className="text-muted text-decoration-line-through">₹{item.product.sellingPrice}</span> &nbsp;
                              <span className="text-success">{item.product.discountPercent}% off</span>
                            </CardText>

                            <CardText><strong>Delivery To:</strong> {user?.address || "N/A"}</CardText>
                            <CardText><strong>Phone:</strong> {user?.phoneNo || "N/A"}</CardText>

                            <div className="d-flex align-items-center mt-3 mb-2">
                              <Button color="danger" onClick={() => handleDecrement(item.product.productId)}>-</Button>
                              <Input
                                type="number"
                                value={quantities[item.product.productId] || 1}
                                readOnly
                                className="mx-2 text-center"
                                style={{ width: "60px" }}
                              />
                              <Button color="success" onClick={() => handleIncrement(item.product.productId)}>+</Button>
                            </div>
                          </Col>
                        </Row>
                      </Card>
                    </Col>
                  ))}
                </Row>

                <div className="d-flex justify-content-center mt-4">
                  <Button color="warning" onClick={handlePlaceOrder}>Place Order</Button>
                </div>
                <h4 className="mb-4 mt-3 text-center">Total Amount: ₹ {totalAmount.toFixed(2)}</h4>
                {successMessage && (
                  <div className="text-success text-center mt-3">{successMessage}</div>
                )}
              </CardBody>
            </Card>
          </Col>

          {/* Price Details Section */}
          <Col xs={12} md={5}>
            <Card className="p-3">
              <h5 className="text-dark" >PRICE DETAILS</h5>
              <hr style={{ marginTop: "5px", marginBottom: "15px" }} />
              {product.map((item, index) => {
                const quantity = quantities[item.product.productId] || 1;
                const price = item.product.sellingPrice;
                const discountPercent = item.product.discountPercent || 0;
                const totalPrice = price * quantity;
                const discountAmount = (totalPrice * discountPercent) / 100;
                const packagingFee = 50;
                const finalAmount = totalPrice - discountAmount + packagingFee;


                return (
                  <div key={index} className="mb-3">
                    <CardText className="d-flex justify-content-between">
                      <span><strong className="text-secondary">Price ({quantity} items)</strong></span>
                      <span>₹ {totalPrice}</span>
                    </CardText>

                    <CardText className="d-flex justify-content-between">
                      <span><strong className="text-secondary">Discount</strong></span>
                      <span>- {discountPercent} % (₹{discountAmount.toFixed(2)})</span>
                    </CardText>

                    <CardText className="d-flex justify-content-between">
                      <span><strong className="text-secondary">Secured Packaging Fee</strong></span>
                      <span>₹ {packagingFee}</span>
                    </CardText>
                    <hr />
                    <h4 className="d-flex justify-content-between">
                      <span><strong>Total Amount</strong></span>
                      <span>₹ {finalAmount.toFixed(2)}</span>
                    </h4>

                    <div className="text-success fw-bold">
                      You will save (₹{discountAmount.toFixed(2)}) on this order
                    </div>
                    <hr />
                  </div>
                );
              })}
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Order;
