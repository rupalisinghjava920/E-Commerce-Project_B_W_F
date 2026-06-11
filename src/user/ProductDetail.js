import { useState, useEffect } from "react";
import { useParams ,useNavigate} from "react-router-dom";
import { Container, Card, CardBody, CardTitle, CardSubtitle, CardText, Button } from "reactstrap";
import { useCart } from "../context/CartContext";
import api from "../api/axiosConfig";



function ProductDetail() {
    const { productId } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const navigate = useNavigate();

    const handleAddToCart = () => {
        addToCart(product)
            .then(() => {
                // alert("Product added to cart successfully!");
            })
            .catch(() => {
                // alert("Failed to add product to cart.");
            });
    };


    useEffect(() => {
          api.get(`/products/${productId}`)
            
            .then((res) => {
                console.log("Product data:", res.data);
                setProduct(res.data);
            })
            .catch((err) => console.error("Fetch error:", err));
    }, [productId]);



    if (!product) {
        return <h2>Product not found</h2>;
    }

    return (
        <Container className="mt-5">
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Card>
                    <div>

                        {/* Left: Image */}
                        <img
                            alt={product.name}
                            src={`http://localhost:8080/uploads/${product.image1}`}
                            style={{ height: '230px', objectFit: 'cover' }}
                            onError={e => { e.target.src = '/default-image.png'; }}
                        />
                        <img
                            alt={product.name}
                            src={`http://localhost:8080/uploads/${product.image2}`}
                            style={{ height: '230px', objectFit: 'cover' }}
                            onError={e => { e.target.src = '/default-image.png'; }}
                        />

                        <img
                            alt={product.name}
                            src={`http://localhost:8080/uploads/${product.image3}`}
                            style={{ height: '230px', objectFit: 'cover' }}
                            onError={e => { e.target.src = '/default-image.png'; }}
                        />

                        {/* Right: Content */}
                        <div style={{ flex: '2 1 100%', paddingLeft: '20px', marginTop: '20px' }}>
                            <CardBody>
                                <CardTitle tag="h2">{product.name}</CardTitle>
                                <CardSubtitle className="mb-2 text-muted" tag="h6">{product.category?.name}</CardSubtitle>
                                <CardText className="card-text">{product.description}</CardText>
{/* 
                                <div className="mb-4">
                                    <span style={{ backgroundColor: '#388e3c', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '14px', }}>
                                        {[...Array(5)].map((_, index) => (<span key={index}>{index < Math.floor(product.rating) ? '★' : '☆'}</span>))}
                                        <span style={{ marginLeft: '5px' }}>{product.rating}</span>
                                    </span>
                                    <span style={{ color: '#878787', marginLeft: '6px', fontSize: '14px', }}>({product.reviews})</span>
                                </div> */}

                                <div className="mb-2">
                                    <span style={{ fontSize: '20px', fontWeight: 'bold' }}>₹ {product.totalAmount}</span>
                                    <span style={{ textDecoration: 'line-through', margin: '0 8px', color: '#878787' }}>₹{product.sellingPrice}</span>
                                    <span style={{ color: '#388e3c', fontWeight: 'bold' }}> {product.discountPercent}% off</span>
                                </div>

                                <div style={{ fontSize: '14px', color: '#212121', marginBottom: '10px' }}>
                                    Free delivery
                                </div>

                                <div className="d-flex  mt-3 gap-5 justify-content-center"  >

                                    <Button color="primary" onClick={handleAddToCart} style={{ minWidth: '300px', height: '40px' }}>
                                        Add to Cart
                                    </Button>
                                    {/* <Button color="warning" tag={Link} to="/order" state={{ product }} style={{ minWidth: '300px', height: '40px' }}>
                                        Buy now
                                    </Button> */}
                                    <Button color="warning"  onClick={() => {  localStorage.removeItem("cartOrder");
                                        localStorage.setItem("buyNowProduct", JSON.stringify(product));
                                       navigate("/order");}} style={{ minWidth: '300px', height: '40px' }}>  Buy Now</Button>

                                </div>
                            </CardBody>
                        </div>
                    </div>
                </Card>
            </div>
        </Container>
    );
}

export default ProductDetail;
