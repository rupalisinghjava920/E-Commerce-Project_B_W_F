import { Container, Row, Col, Card, CardBody, CardTitle, CardSubtitle, CardText } from "reactstrap";
import { Link } from "react-router-dom";
import ExtraNavbar from "./ExtraNavbar";
import { useState, useEffect } from "react";
import api from "../api/axiosConfig";

function Home({ searchTerm }) {
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products")
      .then(response => {
        console.log("HOME API DATA 👉", response.data);
        setProducts(response.data);
      })
      .catch(error => console.error("Error fetching products:", error));
  }, []);

  const filteredProducts = products
    .filter((item) => category === "all" || item.category?.name === category)
    .filter((item) =>
      (item.name?.toLowerCase() || "").includes((searchTerm || "").toLowerCase())
    );

  return (
    <div className="mt-5">
      <Container>
        <ExtraNavbar setCategory={setCategory} />
        <Row className="g-5 mt-3 justify-content-center">
          {filteredProducts.map((product) => (
            <Col xs={12} sm={6} md={4} lg={3} key={product.productId}>
              <Link to={`/product/${product.productId}`} style={{ textDecoration: "none", color: "inherit" }}>
                <Card className="mb-4 h-100 shadow-sm">
                  <img
                    alt={product.name}
                    src={`http://localhost:8080/uploads/${product.image1}`}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover"
                    }}
                    onError={e => { e.target.src = '/default-image.png'; }}
                  />
                  <CardBody className="d-flex flex-column">
                    <CardTitle tag="h6">{product.name}</CardTitle>

                    <CardSubtitle className="mb-2 text-muted" tag="small">
                      {product.category?.name}
                    </CardSubtitle>

                    <CardText style={{
                      fontSize: "14px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical"
                    }}>
                      {product.description}
                    </CardText>

                    <div className="mt-auto">
                      <span style={{ fontWeight: "bold" }}>₹ {product.totalAmount}</span>
                      <span style={{ textDecoration: "line-through", margin: "0 8px", color: "#878787" }}>
                        ₹{product.sellingPrice}
                      </span>
                      <span style={{ color: "green" }}>
                        {product.discountPercent}% off
                      </span>

                      <div style={{ fontSize: "12px" }}>Free delivery</div>
                    </div>

                  </CardBody>

                </Card>

              </Link>
            </Col>
          ))}
          {filteredProducts.length === 0 && (
            <p>No products found.</p>
          )}
        </Row>
      </Container>
    </div>
  );
}


export default Home;
