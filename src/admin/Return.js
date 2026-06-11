import React, { useEffect, useState } from "react";
import axios from "axios";
import SideBar from "./SideBar";
import { Container, Row, Col, Card, CardBody, CardTitle } from "reactstrap";

function Return() {
  const [returnedOrders, setReturnedOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/orders/status/RETURNED")
      .then(res => setReturnedOrders(res.data))
      .catch(err => console.error("Failed to load return orders", err));
  }, []);

  return (

     <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: '#ffffff' }}>
      <SideBar />
      <div className="p-4 flex-grow-1 overflow-auto">
        <Container className="mt-4">
      <h2>✅ Return Products</h2>
      <Row>
       {returnedOrders.length === 0 ? (
  <p>No returned products found.</p>
) : (
  <Row>
    {returnedOrders.map(order => (
      <Col md={4} key={order.id} className="mb-3">
        <Card>
          <CardBody>
            <img
              src={
                order.product?.image1
                  ? `http://localhost:8080/uploads/${order.product.image1}`
                  : "/default-image.png"
              }
              alt={order.product?.name || "Product"}
              width="100%" height="200px" style={{ objectFit: "cover" }}
            />
            <CardTitle tag="h5">{order.product?.name || "No Name"}</CardTitle>
            <p>Price: ₹{order.product?.price ?? 0}</p>
            <p>Quantity: {order.quantity}</p>
          </CardBody>
        </Card>
      </Col>
    ))}
  </Row>
)}

      </Row>
    </Container>
        </div>
      </div>
    
  );
}

export default Return;
