import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Container, Form, FormGroup, Label, Row, Col, Card,Input } from 'reactstrap';
import SideBar from './SideBar';
import Header from './Header';
import api from '../api/axiosConfig';

function CategoryUpdate() {
    const [categoryName, setCategoryName] = useState("");
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/admin/getCategoryById/${id}`)
            .then(res => {
                setCategoryName(res.data.name);
            })
            .catch(err => {
                console.error("Error fetching category:", err);
            });
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/admin/updateCategory/${id}`, {
                name: categoryName
            });
            console.log("Category updated");
            navigate('/admin/view-category'); // Redirect after update
        } catch (err) {
            console.error("Error updating category:", err);
        }
    };

    return (
        <div className="d-flex justify-content-center " style={{ height: "auto%", backgroundColor: 'rgba(233, 223, 223, 0.57)' }}>
            <SideBar />
            <div className="p-4 flex-grow-1 overflow-auto ">
                <Header/>
                <Container>
                     <h4 className="mb-4 mt-5" style={{marginLeft:'220px'}}>Update Category</h4>
                    <Form onSubmit={handleSubmit}>
                        <Row className='justify-content-center'>
                            <Card className="p-5 shadow-sm" style={{ width: "600px", height: "300px" }}>
                                <Col md={12}>
                                   
                                    <FormGroup>
                                        <Label for="category">Category Name</Label>
                                        {/* <InputGroup>
                                            <InputGroupText className='icon-style'>
                                                <i className="fas fa-list"></i>
                                            </InputGroupText> */}
                                            <Input
                                                id="category"
                                                type="text"
                                                className="custom"
                                                 placeholder="category update"
                                                value={categoryName}
                                                onChange={(e) => setCategoryName(e.target.value)}
                                            />
                                        {/* </InputGroup> */}
                                    </FormGroup>
                                    <Button type="submit" color="primary" className='w-100'>
                                        Update Category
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

export default CategoryUpdate;
