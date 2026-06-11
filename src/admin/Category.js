
import { useState } from 'react';
import { Button, Container, Form, FormGroup, Label, Row, Col, Card, Input } from 'reactstrap';
import SideBar from "./SideBar";
import Header from './Header';
import api from '../api/axiosConfig';

function Category() {
    const [errorMessage, setErrorMessage] = useState("");
    const [categoryName, setCategoryName] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        try {
            const res = await api.post("/admin/category", {
                name: categoryName
            });
            console.log("Category saved:", res.data);
            setCategoryName("");
            setErrorMessage("");
        } catch (err) {
            if (err.response && err.response.status === 400) {
                setErrorMessage("Category already exists!");
            } else {
                console.error("Error saving Category:", err);
                setErrorMessage("Something went wrong!");
            }
        }
    };

    return (
        <div className="d-flex justify-content-center" style={{ height: "auto%", backgroundColor: 'rgba(233, 223, 223, 0.57)' }}>
            <SideBar />
            <div className="p-4 flex-grow-1 overflow-auto ">
                <Header />
                <Container>
                    <h4 className="mb-4 mt-5" style={{ marginLeft: '220px' }}>Category</h4>
                    <Form onSubmit={handleSubmit}>
                        <Row className='justify-content-center'>
                            <Card className="p-5 shadow-sm" style={{ width: "600px", height: "250px" }}>
                                <Col md={12}>
                                    <FormGroup>
                                        <Label for="brand">Add Category</Label>

                                        <Input
                                            id="category"
                                            placeholder="category add"
                                            type="text" required
                                            className="custom"
                                            value={categoryName}
                                            onChange={(e) => setCategoryName(e.target.value)}
                                        />

                                        {errorMessage && (
                                            <div style={{ color: "red", marginTop: "5px", fontSize: "14px" }}>
                                                {errorMessage}
                                            </div>
                                        )}

                                    </FormGroup>
                                    <Button type="submit" color="primary" className='w-100'>
                                        Add Category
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

export default Category;

