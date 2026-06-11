import React from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, CardText } from "reactstrap";
import { useProducts } from "../context/ProductContext";
import SideBar from "./SideBar";

function Approved() {
    const { products } = useProducts();

    // ✅ Show only approved products
    const approvedItems = products.filter(item => {
        const status = item.status?.trim().toLowerCase();
        return status === "approved";
    });

    return (
        <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: '#ffffff' }}>
            <SideBar />
            <div className="p-4 flex-grow-1 overflow-auto">
                <Container>
                    <h2>Approved Products ({approvedItems.length})</h2>

                    {approvedItems.length === 0 ? (
                        <p>No Approved products.</p>
                    ) : (
                        <Row>
                            {approvedItems.map(item => (
                                <Col md={6} lg={4} key={item.id} className="mb-4">
                                    <Card style={{ width: "290px" }} className="mt-3">
                                        <CardBody>
                                            <img
                                                src={`http://localhost:8080/uploads/${item.image1}`}
                                                width="100%"
                                                alt={item.name || "product image"}
                                                style={{ height: '200px', objectFit: 'contain' }}
                                                onError={(e) => { e.target.src = '/default-image.png'; }}
                                            />
                                            {/* NAME */}
                                            <CardTitle tag="h5" className="mt-3">
                                                {item.name}
                                            </CardTitle>

                                            {/* CATEGORY */}
                                            <CardText className="text-secondary">
                                                <strong>Category:</strong> {item.category?.name || "N/A"}
                                            </CardText>

                                            {/* BRAND */}
                                            <CardText className="text-secondary">
                                                <strong>Brand:</strong> {item.brand?.brandName || "N/A"}
                                            </CardText>

                                            {/* PRICE */}
                                            <CardText className="text-danger" tag="h6">
                                                <strong>Price: ₹</strong> {item.totalAmount}
                                            </CardText>

                                            {/* MRP (optional) */}
                                            <CardText>
                                                <strong>MRP:</strong> ₹{item.mrp || "N/A"}
                                            </CardText>

                                            {/* STATUS */}
                                            <CardText className="text-primary d-flex align-items-center gap-2" tag="h6">
                                                <i className="fas fa-check-circle text-success"></i>
                                                Status: {item.status}
                                            </CardText>
                                            {/* DESCRIPTION */}
                                            {item.description && (
                                                <CardText className="text-muted">
                                                    {item.description}
                                                </CardText>
                                            )}
                                        </CardBody>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    )}
                </Container>
            </div>
        </div>
    );
}

export default Approved;
