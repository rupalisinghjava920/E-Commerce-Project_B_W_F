import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import SideBar from "./SideBar";
import { Table, Container } from "reactstrap";

function OrderPending() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await api.get("/orders/allOrder");

            const pending = res.data.filter(
                (o) => o.status === "PENDING"
            );
            setOrders(pending);
        };
        fetch();
    }, []);

    return (
        <div className="d-flex">
            <SideBar />
            <Container className="mt-5">
                <h2 className="text-center mb-3">Pending Orders</h2>
                <Table bordered>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Product</th>
                            <th>User</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.product?.name}</td>
                                <td>{order.user?.name}</td>
                                <td>{order.product?.sellingPrice}</td>
                                <td>{order.quantity}</td>
                                <td>{order.user?.phoneNo || "N/A"}</td>
                                <td>{order.user?.address || order.address || "N/A"}</td>
                                <td>{order.orderDate ? new Date(order.orderDate).toLocaleDateString() : "N/A"}</td>
                                <td>{order.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Container>
        </div>
    );
}

export default OrderPending;