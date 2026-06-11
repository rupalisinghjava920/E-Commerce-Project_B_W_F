import { useEffect, useState } from "react";
import { Table, Container } from "reactstrap";
import Sidebar from "./SideBar";
import api from "../api/axiosConfig";

function OrderApproved() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchApprovedOrders = async () => {
      try {
        // IMPORTANT: string use karo (APPROVED)
        const response = await api.get("/orders/status/APPROVED");
        setOrders(response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchApprovedOrders();
  }, []);

  return (
    <div className="d-flex">
      <Sidebar />

      <Container className="mt-5">
        <h2 className="text-center mb-3">Approved Orders</h2>

        <Table bordered>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>User</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Date</th>
              <th>Phone</th>
              <th>Address</th>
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
                <td>{order.orderDate ? new Date(order.orderDate).toLocaleDateString() : "N/A"}</td>
                <td>{order.user?.phoneNo || "N/A"}</td>
                <td>{order.user?.address || order.address || "N/A"}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>

      </Container>
    </div>
  );
}

export default OrderApproved;