
import { useCart } from "../context/CartContext";
import { Container, Row, Col, Card, CardBody, Button, CardTitle } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useCart();
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const navigate = useNavigate();

  const totalAmount = cart.reduce((acc, item) => {
    const price = parseFloat(item?.product?.sellingPrice || 0);
    const qty = parseInt(item?.quantity || 1);
    return acc + price * qty;
  }, 0);


  return (
    <Container className="mt-4">
      <h2 className="mb-4" >🛒 Cart</h2>
      <h4 className="mb-4 mt-3">Total: ₹{totalAmount}</h4>
      {cart.length === 0 ? (
        <p>Your cart is empty.
          <Link to="/">Continue Shopping</Link></p>
      ) : (
        <div>
          <Row>

            {cart.map((item) => (
              <Col md={6} lg={4} key={item.id} className="mb-4">
                <Card>
                  <CardBody>
                    {/* Product Image */}
                    <img
                      alt={item.product?.name || "No Name"}
                      src={
                        item.product?.image1
                          ? `http://localhost:8080/uploads/${item.product.image1}`
                          : "/default-image.png"
                      }
                      style={{ height: "200px", objectFit: "cover", marginRight: "20px" }}
                    />

                    <CardTitle tag="h5" className="mt-3">
                      {item.product?.name || "No Name"}
                    </CardTitle>

                    {/* Price Section */}
                    <div className="mb-2">
                      <span style={{ fontSize: "18px", fontWeight: "bold" }}>
                        ₹ {item.product?.sellingPrice  || 0}
                      </span>
                      <span style={{ textDecoration: 'line-through', margin: '0 8px', color: '#878787' }}>₹{item.product?.sellingPrice}</span>
                      {item.product?.discountPercent && (
                        <span style={{ color: "#388e3c", fontWeight: "bold" }}> {item.product.discountPercent}% off
                        </span>
                      )}
                    </div>

                    {/* Quantity */}
                    <p>Quantity: {item.quantity}</p>

                    <Button color="danger" onClick={() => removeFromCart(item.id)} className="me-5">
                      Remove
                    </Button>
                    {/* <Button color="warning" tag={Link} to="/order"
                      state={{ product: item.product, quantity: item.quantity,user }} className="me-2">
                      Order Place
                    </Button> */}
                    <Button
                      color="warning"
                      onClick={() => {
                        // localStorage.removeItem("cartOrder");
                        localStorage.setItem("buyNowProduct", JSON.stringify({ product: item.product, quantity: item.quantity, user }));
                        navigate("/order");
                      }}
                    >
                      Buy Now
                    </Button>

                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}
    </Container>
  );
}

export default Cart;
