
import { useEffect, useState } from "react";
import { Container, Row, Col, Table, Input, Pagination, PaginationItem, PaginationLink, FormGroup, Label } from "reactstrap";
import SideBar from './SideBar';
import api from "../api/axiosConfig";

function AllOrders() {
    const [orders, setOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [deliveryBoys, setDeliveryBoys] = useState([]);
    const [selectedBoy, setSelectedBoy] = useState({});

    useEffect(() => {
        const fetchAllOrders = async () => {
            try {
                const response = await api.get(`/orders/allOrder`);
                setOrders(response.data);
            } catch (error) {
                console.error("Error fetching orders:", error);
                setOrders([]);
            }
        };

        fetchAllOrders();
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        console.log("Sending:", newStatus);

        try {
            const res = await api.put(`/orders/${id}/status`, {
                status: newStatus
            });

            console.log("Response:", res.data);

            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order.id === id ? { ...order, status: newStatus } : order
                )
            );

        } catch (error) {
            console.error("Error:", error.response?.data);
        }
    };

    //assign order delivery boy
    useEffect(() => {
        const fetchDeliveryBoys = async () => {
            try {
                const res = await api.get("/users/delivery-boys");
                setDeliveryBoys(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchDeliveryBoys();
    }, []);

    const assignOrder = async (orderId) => {
        try {
            const deliveryBoyId = selectedBoy[orderId];

            if (!deliveryBoyId) {
                alert("Please select delivery boy");
                return;
            }

            await api.put("/orders/assign", {
                orderId: orderId,
                deliveryBoyId: deliveryBoyId
            });

            alert("Assigned successfully ✅");

        } catch (err) {
            console.error(err);
        }
    };

    // Search filter
    const filteredOrders = orders.filter((order) =>
        (order.product?.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (order.user?.name || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    return (
        <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: 'rgba(233, 223, 223, 0.57)' }}>
            <SideBar />
            <div className="p-4 flex-grow-1">
                <Container className="mt-5">
                    <Row >
                        <Col md={12}>
                            <Row className="justify-content-between mb-3">
                                <Col md={6} className="d-flex align-items-center">
                                    <FormGroup>
                                        <Label for="itemsPerPageSelect" className="mt-2">Items per page:</Label>
                                        <Input
                                            type="select"
                                            id="itemsPerPageSelect"
                                            value={itemsPerPage}
                                            onChange={handleItemsPerPageChange} style={{ width: "100px", marginTop: '-35px', marginLeft: "100px" }}>
                                            <option value={2}>2</option>
                                            <option value={5}>5</option>
                                            <option value={10}>10</option>
                                            <option value={15}>15</option>
                                        </Input>
                                    </FormGroup>
                                </Col>
                                <Col md={{ size: 4, onset: 5 }} className="d-flex justify-content-end">
                                    <Input
                                        type="text"
                                        placeholder="Search by product or customer name..."
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                        style={{ maxWidth: "300px" }}
                                        className="mt-3"
                                    />
                                </Col>
                            </Row>
                            <h2 className="text-center mb-3">Orders Table</h2>
                            {currentOrders.length > 0 ? (
                                <Table bordered responsive hover className="shadow-sm table-no-wrap">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th>Discount</th>
                                            <th>Packaging Fee</th>
                                            <th>Final Amount</th>
                                            <th>Quantity</th>
                                            <th>Customer Name</th>
                                            <th>Phone</th>
                                            <th>Address</th>
                                            <th>Date</th>
                                            <th>Status</th>
                                            <th>Assign Delivery Boy</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentOrders.map((order, index) => {
                                            const quantity = order.quantity || 1;
                                            // const price = order.product.sellingPrice; 
                                            const price = order.product?.sellingPrice || 0;
                                            const discountPercent = order.product?.discountPercent || 0;
                                            const totalPrice = price * quantity;
                                            const discountAmount = (totalPrice * discountPercent) / 100;
                                            const packagingFee = 50;
                                            const finalAmount = totalPrice - discountAmount + packagingFee;

                                            return (
                                                <tr key={order.id || index}>
                                                    <td>{order.id}</td>
                                                    <td>{order.product?.name || "N/A"}</td>
                                                    <td>₹{totalPrice}</td>
                                                    <td>{discountPercent}%</td>
                                                    <td>₹{packagingFee}</td>
                                                    <td>₹{finalAmount}</td>
                                                    <td>{quantity}</td>
                                                    <td>{order.user?.name || "N/A"}</td>
                                                    <td>{order.user?.phoneNo || "N/A"}</td>
                                                    <td>{order.user?.address || order.address || "N/A"}</td>
                                                    <td>{order.orderDate ? new Date(order.orderDate).toLocaleDateString() : "N/A"}</td>
                                                    <td>
                                                        <select
                                                            value={order.status}
                                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                            className="form-select"
                                                        >
                                                            <option value="PENDING">Pending</option>
                                                            <option value="APPROVED">Approved</option>

                                                            {/* <option value="READY_TO_DISPATCH" disabled={order.status !== "APPROVED"}>
                                                                Ready To Dispatch
                                                            </option> */}
                                                            <option value="READY_TO_DISPATCH">Ready To Dispatch</option>
                                                            <option value="DELIVERED">Delivered</option>
                                                            <option value="REJECTED">Rejected</option>
                                                        </select>
                                                    </td>

                                                    {/* 🔽 Dropdown */}
                                                    <td>
                                                        <select
                                                            className="form-select"
                                                            onChange={(e) =>
                                                                setSelectedBoy({
                                                                    ...selectedBoy,
                                                                    [order.id]: e.target.value
                                                                })
                                                            }
                                                        >
                                                            <option value="">Select</option>
                                                            {deliveryBoys.map((boy) => (
                                                                <option key={boy.id} value={boy.id}>
                                                                    {boy.name}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </td>

                                                    {/* 🔥 Button */}
                                                    <td>
                                                        <button
                                                            className="btn btn-success"
                                                            onClick={() => assignOrder(order.id)}
                                                        >
                                                            Assign
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </Table>
                            ) : (
                                <p className="text-center text-muted">No orders found.</p>
                            )}

                            {totalPages > 1 && (
                                <Pagination className="justify-content-center mt-4">
                                    <PaginationItem disabled={currentPage === 1}>

                                        <PaginationLink previous onClick={() => handlePageChange(currentPage - 1)} />
                                    </PaginationItem>

                                    {[...Array(totalPages)].map((_, idx) => (
                                        <PaginationItem key={idx} active={currentPage === idx + 1}>
                                            <PaginationLink onClick={() => handlePageChange(idx + 1)}>
                                                {idx + 1}
                                            </PaginationLink>
                                        </PaginationItem>
                                    ))}

                                    <PaginationItem disabled={currentPage === totalPages}>
                                        <PaginationLink next onClick={() => handlePageChange(currentPage + 1)} />
                                    </PaginationItem>
                                </Pagination>
                            )}
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
}

export default AllOrders;
