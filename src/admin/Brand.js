import { useState, useEffect } from 'react';
import { Button, Container, Form, FormGroup, Label, Row, Col, Card, Input } from 'reactstrap';
import SideBar from "./SideBar";
import Header from './Header';
import api from "../api/axiosConfig";

function Brand() {
    const [brandName, setBrandName] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [categories, setCategories] = useState([]);
    //const [errorMessage, setErrorMessage] = useState("");


    const handleSubmit = async (e) => {
        e.preventDefault();
       // setErrorMessage("");
        try {
            const res = await api.post("/admin/brand", {
                brandName: brandName,
                categoryId: categoryId
            });
            console.log("Brand saved:", res.data);
            setBrandName(""); 
            // setErrorMessage("");
        } catch (err) {
        if (err.response && err.response.status === 400) {
           // setErrorMessage("Brand already exists!");
        } else {
            // console.error("Error saving Category:", err);
            // setErrorMessage("Something went wrong!");
        }
        }
    };

    useEffect(() => {
        api.get("/admin/getAllCategory")
            .then(res => setCategories(res.data))
            .catch(err => console.error("Error fetching categories:", err));
    }, []);

    return (
        <div className="d-flex justify-content-center" style={{ height: "auto%", backgroundColor: 'rgba(233, 223, 223, 0.57)' }}>
            <SideBar />
            <div className="p-4 flex-grow-1 overflow-auto">
                <Header />
                <Container>
                    <h4 className="mb-4 mt-5" style={{ marginLeft: '220px' }}>Brand</h4>
                    <Form onSubmit={handleSubmit}>
                        <Row className='justify-content-center'>
                            <Card className="p-5 shadow-sm" style={{ width: "600px", height: "300px" }}>
                                <Col md={12}>

                                    <FormGroup>
                                        <Label for="brand">Add Brand</Label>
                                        <Input
                                            id="brand"
                                            placeholder="brand add"
                                            type="text" required
                                            className="custom"
                                            value={brandName}
                                            onChange={(e) => setBrandName(e.target.value)}
                                        />
                                          {/* {errorMessage && (
                                            <div style={{ color: "red", marginTop: "5px", fontSize: "14px" }}>
                                                {errorMessage}
                                            </div>
                                        )} */}
                                    </FormGroup>

                                    <FormGroup>
                                        <Label for="category">Category</Label>
                                        <Input type="select" name="category" id="category" className="custom"
                                            value={categoryId}
                                            onChange={(e) => setCategoryId(e.target.value)} required>
                                            <option value="">Select Category</option>
                                            {Array.isArray(categories) && categories.map((cat) => (
                                                <option key={cat.categoryId} value={cat.categoryId}>{cat.name}</option>
                                            ))}
                                        </Input>
                                    </FormGroup>
                                    <Button type="submit" color="primary" className='w-100'>
                                        Add Brand
                                    </Button>
                                </Col>
                            </Card>
                        </Row>
                    </Form>
                </Container>
            </div>
        </div>
    );
}

export default Brand;
