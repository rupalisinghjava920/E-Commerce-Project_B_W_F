


// // import React, { useEffect, useState } from "react";
// // import SideBar from "./SideBar";
// // import api from "../api/axiosConfig";
// // import {
// //   Container,
// //   Row,
// //   Col,
// //   Card,
// //   CardBody,
// //   CardTitle,
// //   Spinner,
// //   CardText
// // } from "reactstrap";

// // function Delivered() {
// //   const [deliveredOrders, setDeliveredOrders] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   // 📦 Fetch delivered orders
// //   useEffect(() => {
// //     api
// //       .get("/orders/status/DELIVERED")
// //       .then((res) => {
// //         setDeliveredOrders(res.data);
// //         setLoading(false);
// //       })
// //       .catch((err) => {
// //         console.error("Failed to load delivered orders", err);
// //         setLoading(false);
// //       });
// //   }, []);

// //   return (
// //     <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: "#fff" }}>
// //       <SideBar />

// //       <div className="p-4 flex-grow-1 overflow-auto">
// //         <Container>
// //           <h2 className="mb-4">📦 Delivered Orders ({deliveredOrders.length})</h2>

// //           {/* LOADING */}
// //           {loading ? (
// //             <div className="text-center mt-5">
// //               <Spinner color="primary" />
// //               <p>Loading delivered orders...</p>
// //             </div>
// //           ) : deliveredOrders.length === 0 ? (
// //             <p>No delivered orders found.</p>
// //           ) : (
// //             <Row>
// //               {deliveredOrders.map((order) => (
// //                 <Col md={4} key={order.id} className="mb-4">
// //                   <Card className="shadow-sm">

// //                     <CardBody>

// //                       {/* PRODUCT IMAGE */}
// //                       {order.product?.image1 && (
// //                         <img
// //                           src={`http://localhost:8080/uploads/${order.product.image1}`}
// //                           alt={order.product.name}
// //                           width="100%"
// //                           height="180px"
// //                           style={{ objectFit: "contain", borderRadius: "8px" }}
// //                           onError={(e) => {
// //                             e.target.src = "/default-image.png";
// //                           }}
// //                         />
// //                       )}

// //                       {/* PRODUCT NAME */}
// //                       <CardTitle tag="h5" className="mt-3">
// //                         {order.product?.name || "Product Not Found"}
// //                       </CardTitle>

// //                       {/* PRICE */}
// //                       <CardText className="text-danger">
// //                         <strong>Price:</strong> ₹{order.product?.totalAmount || 0}
// //                       </CardText>

// //                       {/* QUANTITY */}
// //                       <CardText>
// //                         <strong>Quantity:</strong> {order.quantity}
// //                       </CardText>

// //                       {/* CUSTOMER */}
// //                       <CardText>
// //                         <strong>Customer:</strong> {order.user?.name || "N/A"}
// //                       </CardText>

// //                       {/* ADDRESS */}
// //                       <CardText className="text-muted">
// //                         <strong>Address:</strong> {order.address || "N/A"}
// //                       </CardText>

// //                       {/* STATUS */}
// //                       <CardText className="text-success fw-bold">
// //                         Status: {order.status}
// //                       </CardText>

// //                       {/* DELIVERY DATE (optional) */}
// //                       {order.deliveredDate && (
// //                         <CardText className="text-primary">
// //                           Delivered On: {order.deliveredDate}
// //                         </CardText>
// //                       )}

// //                     </CardBody>

// //                   </Card>
// //                 </Col>
// //               ))}
// //             </Row>
// //           )}
// //         </Container>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Delivered;



// import React, { useEffect, useState } from "react";
// import SideBar from "./SideBar";
// import api from "../api/axiosConfig";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   CardTitle,
//   Spinner,
//   CardText
// } from "reactstrap";

// function ReadyToDispatch() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api
//       .get("/orders/status/READY_TO_DISPATCH")
//       .then((res) => {
//         setOrders(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Failed to load orders", err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: "#fff" }}>
//       <SideBar />

//       <div className="p-4 flex-grow-1 overflow-auto">
//         <Container>
//           <h2 className="mb-4">
//             📦 Ready To Dispatch Orders ({orders.length})
//           </h2>

//           {loading ? (
//             <div className="text-center mt-5">
//               <Spinner color="primary" />
//               <p>Loading orders...</p>
//             </div>
//           ) : orders.length === 0 ? (
//             <p>No ready to dispatch orders found.</p>
//           ) : (
//             <Row>
//               {orders.map((order) => (
//                 <Col md={4} key={order.id} className="mb-4">
//                   <Card className="shadow-sm">
//                     <CardBody>

//                       {order.product?.image1 && (
//                         <img
//                           src={`http://localhost:8080/uploads/${order.product.image1}`}
//                           alt={order.product.name}
//                           width="100%"
//                           height="180px"
//                           style={{ objectFit: "contain", borderRadius: "8px" }}
//                         />
//                       )}

//                       <CardTitle tag="h5" className="mt-3">
//                         {order.product?.name || "Product Not Found"}
//                       </CardTitle>

//                       <CardText className="text-danger">
//                         <strong>Price:</strong> ₹{order.product?.price || 0}
//                       </CardText>

//                       <CardText>
//                         <strong>Quantity:</strong> {order.quantity}
//                       </CardText>

//                       <CardText>
//                         <strong>Customer:</strong> {order.user?.name || "N/A"}
//                       </CardText>

//                       <CardText className="text-muted">
//                         <strong>Address:</strong> {order.address || "N/A"}
//                       </CardText>

//                       <span className="badge bg-warning text-dark">
//                         {order.status}
//                       </span>

//                     </CardBody>
//                   </Card>
//                 </Col>
//               ))}
//             </Row>
//           )}
//         </Container>
//       </div>
//     </div>
//   );
// }

// export default ReadyToDispatch;


import { useEffect, useState } from "react";
import { Table, Container } from "reactstrap";
import Sidebar from "./SideBar";
import api from "../api/axiosConfig";

function OrderDelivery() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchDeliveryOrders = async () => {
      try {
        // IMPORTANT: string use karo (Delivery)
        const response = await api.get("/orders/status/READY_TO_DISPATCH");
        setOrders(response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchDeliveryOrders();
  }, []);

  return (
    <div className="d-flex">
      <Sidebar />

      <Container className="mt-5">
        <h2 className="text-center mb-3">📦 Ready To Dispatch Orders</h2>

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

export default OrderDelivery;