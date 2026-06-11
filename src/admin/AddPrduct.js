import { useState, useEffect } from 'react';
import { Button, Container, Form, FormGroup, Input, Label, Row, Col, Card } from 'reactstrap';
import './AddProduct.css';
import SideBar from "./SideBar";
import Header from './Header';
import api from "../api/axiosConfig";

function AddProduct() {
    const [formData, setFormData] = useState({
        productId: '',
        name: '',
        description: '',
        sellingPrice: '',
        purchasingPrice: '',
        category: '',
        brand: '',
        mrp: '',
        discountPercent: '',
        totalAmount: '',
        image1: null,
        image2: null,
        image3: null,
    });

    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [filteredBrands, setFilteredBrands] = useState([]);

    useEffect(() => {
        api.get("/admin/getAllCategory")
            .then(res => setCategories(res.data))
            .catch(err => console.error("Error fetching categories:", err));

        api.get("/admin/getAllBrand")
            .then(res => setBrands(res.data))
            .catch(err => console.error("Error fetching brands:", err));
    }, []);

    useEffect(() => {
        if (formData.category) {
            const filtered = brands.filter(b => b.category && b.category.categoryId.toString() === formData.category);
            setFilteredBrands(filtered);
            if (!filtered.some(b => b.brandId.toString() === formData.brand)) {
                setFormData(prev => ({ ...prev, brand: '' }));
            }
        } else {
            setFilteredBrands([]);
            setFormData(prev => ({ ...prev, brand: '' }));
        }
    }, [formData.category, formData.brand, brands]);

    const handleChange = (e) => {
        const { name, value, files, type } = e.target;

        if (type === "file") {
            setFormData({
                ...formData,
                [name]: files[0]
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: files[0],
        }));
    };

    // Auto-calculate total amount
    useEffect(() => {
        const selling = parseFloat(formData.sellingPrice);
        const discount = parseFloat(formData.discountPercent);

        if (!isNaN(selling) && !isNaN(discount)) {
            const total = selling - (selling * discount / 100);
            setFormData(prev => ({
                ...prev,
                totalAmount: total.toFixed(2)
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                totalAmount: ''
            }));
        }
    }, [formData.sellingPrice, formData.discountPercent]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("productId", formData.productId);
        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("sellingPrice", formData.sellingPrice);
        data.append("purchasingPrice", formData.purchasingPrice);
        data.append("categoryId", formData.category);
        data.append("brandId", formData.brand);
        data.append("mrp", formData.mrp);
        data.append("discountPercent", formData.discountPercent);
        data.append("totalAmount", formData.totalAmount);
        data.append("status", "pending");
        data.append("image1", formData.image1);
        data.append("image2", formData.image2);
        data.append("image3", formData.image3);

        try {
            const res = await api.post("/admin/product", data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            console.log("Product saved:", res.data);
            setFormData({
                productId: '',
                name: '',
                description: '',
                sellingPrice: '',
                purchasingPrice: '',
                category: '',
                brand: '',
                mrp: '',
                discountPercent: '',
                totalAmount: '',
                image1: null,
                image2: null,
                image3: null,
            });
            setFilteredBrands([]);
        } catch (error) {
            console.error("Error saving product:", error);
        }
    };

   return (
  <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: 'rgba(233, 223, 223, 0.57)' }}>
    
    <SideBar />

    <div className="flex-grow-1 p-4">
      <Header />

      <Container>
        <h4 className="text-center mt-5 mb-4">Add Product</h4>

        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="p-4 shadow-sm">

              <Form onSubmit={handleSubmit}>
                
                {/* Row 1 */}
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Product Name</Label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>

                  <Col md={6}>
                    <FormGroup>
                      <Label>Category</Label>
                      <Input
                        type="select"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                          <option key={cat.categoryId} value={cat.categoryId}>
                            {cat.name}
                          </option>
                        ))}
                      </Input>
                    </FormGroup>
                  </Col>
                </Row>

                {/* Row 2 */}
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Brand</Label>
                      <Input
                        type="select"
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        disabled={!formData.category}
                        required
                      >
                        <option value="">Select Brand</option>
                        {filteredBrands.map((brand) => (
                          <option key={brand.brandId} value={brand.brandId}>
                            {brand.brandName}
                          </option>
                        ))}
                      </Input>
                    </FormGroup>
                  </Col>

                  <Col md={6}>
                    <FormGroup>
                      <Label>Selling Price</Label>
                      <Input
                        type="text"
                        name="sellingPrice"
                        value={formData.sellingPrice}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>
                </Row>

                {/* Description */}
                <FormGroup>
                  <Label>Description</Label>
                  <Input
                    type="textarea"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </FormGroup>

                {/* Pricing */}
                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Purchasing Price</Label>
                      <Input
                        type="number"
                        name="purchasingPrice"
                        value={formData.purchasingPrice}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label>MRP</Label>
                      <Input
                        type="text"
                        name="mrp"
                        value={formData.mrp}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label>Discount %</Label>
                      <Input
                        type="number"
                        name="discountPercent"
                        value={formData.discountPercent}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>
                </Row>

                {/* Total */}
                <FormGroup>
                  <Label>Total Amount</Label>
                  <Input
                    type="text"
                    name="totalAmount"
                    value={formData.totalAmount}
                    readOnly
                  />
                </FormGroup>

                {/* Images */}
                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Image 1</Label>
                      <Input type="file" name="image1" onChange={handleFileChange} required />
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label>Image 2</Label>
                      <Input type="file" name="image2" onChange={handleFileChange} required />
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label>Image 3</Label>
                      <Input type="file" name="image3" onChange={handleFileChange} required />
                    </FormGroup>
                  </Col>
                </Row>

                {/* Button */}
                <Button color="primary" className="w-100 mt-3">
                  Add Product
                </Button>

              </Form>

            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  </div>
);

}

export default AddProduct;

