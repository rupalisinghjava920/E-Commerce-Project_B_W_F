import { Container, Row, Col, Table } from "reactstrap";
import SideBar from "./SideBar";
import Header from './Header';
import { useState ,useEffect} from "react";
import { Pagination ,Form} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import './AddProduct.css';
import api from "../api/axiosConfig";


function ViewProduct() {
  const { products, setProducts } = useProducts();
 const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(5);
  
  const filteredProducts = products.filter((product) =>
  product.name && product.name.toLowerCase().includes(searchTerm.toLowerCase())
);

const handleStatusChange = (productId, status) => {
  api.put(`/admin/updateStatus/${productId}?status=${status}`)
    .then(() => {
      setProducts(prev =>
        prev.map(p =>
          p.productId === productId ? { ...p, status } : p
        )
      );
    });
};
 
  useEffect(() => {
  api.get("/admin/getAllProduct")
    .then(response => {
      console.log("Products fetched:", response.data);
      setProducts(response.data);
    })
    .catch(error => console.error("Fetch error:", error));
}, [setProducts]);

  // Pagination logic for filtered products
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  // Handle delete product
  const handleDelete = (productId) => {
  if (window.confirm("Are you sure you want to delete this product?")) {
    api
      .delete(`/admin/deleteProduct/${productId}`)
      .then(() => {
        // setProducts(prevProducts => prevProducts.filter(product => product.productId !== productId));

        // const updatedFilteredLength = filteredProducts.length - 1;
        // if ((currentPage - 1) * itemsPerPage >= updatedFilteredLength && currentPage > 1) {
        //   setCurrentPage(currentPage - 1);
        // }
         const updatedProducts = products.filter(product => product.productId !== productId);
        setProducts(updatedProducts);

        // Optional: if you're paginating and want to go back a page when the current one is empty
        const updatedFilteredLength = updatedProducts.length;
        if ((currentPage - 1) * itemsPerPage >= updatedFilteredLength && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        }
      })
      .catch((error) => {
        console.error("Delete failed:", error.response?.data || error.message);
      });
  }
};



const handleUpdate = (id) => {
  navigate(`/admin/update-product/${id}`);
};



  //pagination
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  //search
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  //select page
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };


  return (
    <div className="d-flex " style={{ minHeight: "100vh", backgroundColor: 'rgba(233, 223, 223, 0.57)' }}>
      <SideBar />
       <div className="p-4 flex-grow-1 ">
        <Header/>
      <Container>
        <Row>
          <Col md={12}>
            <Row className="justify-content-center mb-3">
              <Col md={6} className="d-flex align-items-center">
                <Form.Group controlId="itemsPerPageSelect" className="d-flex align-items-center">
                  <Form.Label className="me-2 mb-0 mt-5">Items per page:</Form.Label>
                  <Form.Select value={itemsPerPage} onChange={handleItemsPerPageChange} style={{ width: "100px" ,marginTop:'45px'}}>
                    <option value={2}>2</option>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6} className="d-flex justify-content-end mt-5">
                <Form.Control type="text" placeholder="Search product..." value={searchTerm}
                  onChange={handleSearchChange} style={{ maxWidth: "300px" }}/>
              </Col>
            </Row>
            <div >
              <Table bordered responsive hover className="shadow-sm table-no-wrap">
                <thead className="table-dark">
                  <tr>
                    <th>S.No</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Brand</th>
                    <th>Description</th>
                    <th>SellingPrice</th>
                    <th>PurchasPrice</th>
                    <th>MRP</th>
                    <th>Discount</th>
                     <th>TotalAmount</th>
                    <th>Image</th>
                    <th>Action</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {currentProducts.length > 0 ? (
                    currentProducts.map((product, index) => (
                      <tr key={product.id}>
                        <td>{indexOfFirstItem + index + 1}</td>
                        <td>{product.name}</td>
                        <td>{product.category?.name}</td>
                        <td>{product.brand?.brandName}</td>
                        <td>{product.description}</td>
                        <td>{product.sellingPrice}</td>
                        <td>{product.purchasingPrice}</td>
                        <td>{product.mrp}</td>
                        <td>{product.discountPercent}</td>
                        <td>{product.totalAmount}</td>
                        <td>
                         <img src={`http://localhost:8080/uploads/${product.image1}`} width="50" alt={product.name || "product  image"} 
                          onError={(e) => { e.target.src = '/default-image.png'; }}/>

                        </td>
                        <td>
                          <button className="btn btn-sm  me-2" onClick={() => handleUpdate(product.productId)}><i class="fas fa-edit" style={{ color: 'blue', fontSize: '18px' }}></i></button>
                          <button className="btn btn-sm  me-2" onClick={() => handleDelete(product.productId)}><i class="fas fa-trash-alt" style={{ color: 'red', fontSize: '18px' }}></i></button>
                          {/* <Link to={`/product/${product.productId}`} className="btn btn-sm me-2">
                            <i className="fas fa-eye text-success"></i>
                          </Link> */}
                        </td>
                        <td>
                          <Form.Select
                            value={product.status}
                            onChange={(e) => handleStatusChange(product.productId, e.target.value)}
                            style={{ width: "120px" }}
                          >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                          </Form.Select>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9">No products found.</td>
                    </tr>
                  )}
                </tbody>

              </Table>
            </div>
            {/* Pagination aligned right */}
            {/* {totalPages > 1 && (
              <Pagination className="justify-content-center">
                <Pagination.Prev
                  onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                />

                {[...Array(totalPages)].map((_, idx) => (
                  <Pagination.Item
                    key={idx + 1}
                    active={idx + 1 === currentPage}
                    onClick={() => handlePageChange(idx + 1)}
                  >
                    Previous
                  </Pagination.Item>
                ))}

                <Pagination.Next
                  onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                />
              </Pagination>
            )} */}

            {totalPages > 1 && (
              <Pagination className="justify-content-center">
                <Pagination.Item
                  onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </Pagination.Item>

                {[...Array(totalPages)].map((_, idx) => (
                  <Pagination.Item
                    key={idx + 1}
                    active={idx + 1 === currentPage}
                    onClick={() => handlePageChange(idx + 1)}
                  >
                    {idx + 1}
                  </Pagination.Item>
                ))}

                <Pagination.Item
                  onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Pagination.Item>
              </Pagination>
            )}
          </Col>
        </Row>
      </Container >
      </div>
    </div >
  );
}

export default ViewProduct;



