import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Table } from "reactstrap";
import SideBar from "./SideBar";
import Header from './Header';
import { useState, useEffect } from "react";
import { Pagination, Form } from "react-bootstrap";
import api from '../api/axiosConfig';

function ViewBrand() {
  const [brands, setBrands] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = () => {
    api.get("/admin/getAllBrand")
      .then((res) => {
        setBrands(res.data);
      })
      .catch((err) => {
        console.error("Error fetching brands:", err);
      });
  };

  const handleDelete = (brandId) => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      api.delete(`/admin/deleteBrand/${brandId}`)
        .then(() => {
          setBrands((prev) => prev.filter((brand) => brand.brandId !== brandId));
        })
        .catch((err) => {
          console.error("Error deleting brand:", err);
        });
    }
  };

  const handleUpdate = (brandId) => {
    navigate(`/admin/update-brand/${brandId}`);
  };

  const filteredBrands = brands.filter((brand) =>
    brand.brandName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredBrands.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBrands = filteredBrands.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: '#f5f5f5' }}>
      <SideBar />
      <div className="p-4 flex-grow-1 overflow-auto">
        <Header/>
        <Container>
          <Row className="justify-content-between mb-3">
            <Col md={4}>
              <Form.Group className="d-flex align-items-center">
                <Form.Label className="me-2 mb-0 mt-5">Items per page:</Form.Label>
                <Form.Select value={itemsPerPage} onChange={handleItemsPerPageChange} style={{ width: "100px",marginTop:'45px' }}>
                  <option value={2}>2</option>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4} className="d-flex justify-content-end mt-5">
              <Form.Control
                type="text"
                placeholder="Search brand..."
                value={searchTerm}
                onChange={handleSearchChange}
                style={{ maxWidth: "300px" }}
              />
            </Col>
          </Row>

          <Table bordered responsive hover className="shadow-sm">
            <thead className="table-dark text-center">
              <tr>
                <th>S.No</th>
                <th>Brand Name</th>
                <th>Category</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentBrands.length > 0 ? (
                currentBrands.map((brand, index) => (
                  <tr key={brand.brandId}>
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td>{brand.brandName}</td>
                    <td>{brand.category ? brand.category.name: "No Category"}</td>
                    <td>
                      <button className="btn btn-sm me-2" onClick={() => handleDelete(brand.brandId)}>
                        <i className="fas fa-trash-alt text-danger"></i>
                      </button>
                      <button className="btn btn-sm" onClick={() => handleUpdate(brand.brandId)}>
                        <i className="fas fa-edit text-primary"></i>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center">No brands found.</td>
                </tr>
              )}
            </tbody>
          </Table>

          {/* Pagination */}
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
        </Container>
      </div>
    </div>
  );
}

export default ViewBrand;
