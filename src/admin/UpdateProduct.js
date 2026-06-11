
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from './Header';
import { Button, Container, FormGroup, Input, Label, Row, Col, Form, Card } from 'reactstrap';
import SideBar from './SideBar';
import api from '../api/axiosConfig';

function UpdateProduct() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [product, setProduct] = useState({
    productId: '',
    name: '',
    description: '',
    sellingPrice: '',
    category: '',
    brand: '',
    mrp: '',
    purchasingPrice: '',
    discountPercent: '',
    totalAmount: '',
    image1: null,
    image2: null,
    image3: null,

  });

  useEffect(() => {
    // Fetch product details
    api.get(`/admin/getProduct/${productId}`)
      .then(response => {
        const data = response.data;
        setProduct({
          name: data.name || '',
          description: data.description || '',
          sellingPrice: data.sellingPrice || '',
          category: data.category ? data.category.categoryId : '',
          brand: data.brand ? data.brand.brandId : '',
          purchasingPrice: data.purchasingPrice || '',
          mrp: data.mrp || '',
          discountPercent: data.discountPercent || '',
          totalAmount: data.totalAmount || '',
          image1: null,
          image2: null,
          image3: null,
        });
      })
      .catch(err => console.error("Fetch product error:", err));

    // Fetch categories and brands
    api.get("/admin/getAllCategory")
      .then(res => setCategories(res.data))
      .catch(err => console.error("Fetch categories error:", err));

    api.get("/admin/getAllBrand")
      .then(res => setBrands(res.data))
      .catch(err => console.error("Fetch brands error:", err));
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setProduct(prev => ({ ...prev, [name]: files[0] }));
  };

  //totalamount auto-calculate
  useEffect(() => {
    const selling = parseFloat(product.sellingPrice);
    const discount = parseFloat(product.discountPercent);

    if (!isNaN(selling) && !isNaN(discount)) {
      const total = selling - (selling * discount / 100);
      setProduct(prev => ({
        ...prev,
        totalAmount: total.toFixed(2)
      }));
    } else {
      setProduct(prev => ({
        ...prev,
        totalAmount: ''
      }));
    }
  }, [product.sellingPrice, product.discountPercent]);


  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    // Append fields explicitly
    formData.append('productId', productId);
    formData.append('name', product.name);
    formData.append('description', product.description);
    formData.append('sellingPrice', product.sellingPrice);
    formData.append('category', product.category);
    formData.append('brand', product.brand);
    formData.append('purchasingPrice', product.purchasingPrice);
    formData.append('mrp', product.mrp);
    formData.append('discountPercent', product.discountPercent || 0);

    // Append images only if selected
    if (product.image1) formData.append('image1', product.image1);
    if (product.image2) formData.append('image2', product.image2);
    if (product.image3) formData.append('image3', product.image3);

    api.post(`/admin/updateProduct/${productId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
      .then(() => {
        navigate("/admin/view-product");
      })
      .catch(err => {
        console.error("Update error:", err);
      });
  };

  return (
    <div className="d-flex" style={{ backgroundColor: 'rgba(233, 223, 223, 0.57)' }}>
      <SideBar />
      <div className="p-4 flex-grow-1 overflow-auto">
        <Header />
        <Container className="mt-4">
          <h4 className="mb-4 mt-5" style={{ marginLeft: '220px' }}>Update Product</h4>
          <Row className='justify-content-center'>
            <Card className="p-5 shadow-sm" style={{ width: "600px" }}>
              <Col md={12}>
                <Form onSubmit={handleSubmit}>
                  <FormGroup>
                    <Label for="name">Product Name</Label>
                    <Input type="text" name="name" id="name" placeholder="Enter product name"
                      className="custom" value={product.name} onChange={handleChange} />
                  </FormGroup>

                  <FormGroup>
                    <Label for="category">Category</Label>
                    <Input
                      type="select"
                      name="category"
                      id="category"
                      value={product.category}
                      onChange={handleChange}
                      className="custom">
                      <option value="">Select Category</option>
                      {categories.map(cat => (
                        <option key={cat.categoryId} value={cat.categoryId}>
                          {cat.name}
                        </option>
                      ))}
                    </Input>

                  </FormGroup>

                  <FormGroup>
                    <Label for="brand">Brand</Label>

                    <Input
                      type="select"
                      name="brand"
                      id="brand"
                      value={product.brand}
                      onChange={handleChange}
                      className="custom">
                      <option value="">Select Brand</option>
                      {brands.map(brand => (
                        <option key={brand.brandId} value={brand.brandId}>
                          {brand.brandName}
                        </option>
                      ))}
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Label for="description">Description</Label>
                    <Input
                      type="textarea"
                      name="description"
                      id="description"
                      placeholder="Enter product description"
                      className="custom"
                      value={product.description}
                      onChange={handleChange} />
                  </FormGroup>

                  <FormGroup>
                    <Label for="originalPrice">Selling Price</Label>
                    <Input type="text" name="sellingPrice" placeholder="Enter sellingPrice" className="custom"
                      value={product.sellingPrice} onChange={handleChange} />
                  </FormGroup>

                  <FormGroup>
                    <Label for="purchasingPrice">Purchasing Price</Label>
                    <Input type="number" name="purchasingPrice" id="purchasingPrice" placeholder="Enter purchasingPrice"
                      className="custom" value={product.purchasingPrice} onChange={handleChange} step="0.01" min="0" />
                  </FormGroup>

                  <FormGroup>
                    <Label for="mrp">MRP</Label>
                    <Input type="number" name="mrp" placeholder="Enter mrp" className="custom"
                      step="0.01" value={product.mrp} onChange={handleChange} required />
                  </FormGroup>
                  <FormGroup>
                    <Label for="discountPercent">Discount %</Label>
                    <Input type="text" name="discountPercent" placeholder="Enter discountPercent" className="custom"
                      value={product.discountPercent} onChange={handleChange} />
                  </FormGroup>

                  <FormGroup>
                    <Label for="totalAmount">Total Amount</Label>
                    <Input type="text" name="totalAmount" id="totalAmount" className="custom"
                      value={product.totalAmount} readOnly />
                  </FormGroup>

                  <FormGroup>
                    <Label for="image1">Image1</Label>
                    <Input type="file" name="image1" id="image1" className="custom"
                      onChange={handleFileChange} accept="image/*" />
                  </FormGroup>

                  <FormGroup>
                    <Label for="image2">Image2</Label>
                    <Input
                      type="file"
                      name="image2"
                      id="image2"
                      className="custom"
                      onChange={handleFileChange}
                      accept="image/*"
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label for="image3">Image3</Label>
                    <Input
                      type="file"
                      name="image3"
                      id="image3"
                      className="custom"
                      onChange={handleFileChange}
                      accept="image/*"
                    />
                  </FormGroup>

                  <Button type="submit" color="primary" className='w-100'>
                    Update Product
                  </Button>
                </Form>
              </Col>
            </Card>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default UpdateProduct;
