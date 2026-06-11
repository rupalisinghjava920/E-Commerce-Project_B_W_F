import { NavLink, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaShoppingCart } from "react-icons/fa";


function SideBar() {

    const location = useLocation();

    const [openDropdown, setOpenDropdown] = useState(null); // 'category', 'brand', etc.

    const toggleDropdown = (menuName) => {
        setOpenDropdown((prev) => (prev === menuName ? null : menuName));
    };

    useEffect(() => {
        if (location.pathname.includes("/admin/category") ||
            location.pathname.includes("/admin/view-category") ||
            location.pathname.includes("/admin/update-category")
        ) {
            setOpenDropdown("category");
        } else if (location.pathname.includes("/admin/brand") ||
            location.pathname.includes("/admin/view-brand") ||
            location.pathname.includes("/admin/update-brand")
        ) {
            setOpenDropdown("brand");
        } else if (
            location.pathname.includes("/admin/add-product") ||
            location.pathname.includes("/admin/view-product") ||
            location.pathname.startsWith("/admin/update-product")
        ) {
            setOpenDropdown("product");
        } else if(
            location.pathname.includes("/admin/orders/all-orders") ||
            location.pathname.includes("/admin/orders/pending") ||
            location.pathname.includes("/admin/orders/approved") ||
            location.pathname.startsWith("/admin/orders/rejected") ||
            location.pathname.startsWith("/admin/orders/delivered")
        ){
            setOpenDropdown("allOrder");
        }
        else {
            setOpenDropdown(null);
        }
    }, [location.pathname]);

    return (
        <div className=" text-white " style={{ backgroundColor: " rgba(46, 221, 221, 0.81)", width: "250px", minHeight: "100vh" }}>
            {/* <h5 className="mb-4 text-warning"><i class="fas fa-home" style={{ color: '#ffc107', fontSize: '20px' }}></i> Admin Plane</h5> */}
            <ul className="nav flex-column">
                <li className="nav-item">
                    <NavLink to="/admin/dashboard" className="nav-link text-white">
                        <i class="fas fa-home" style={{ fontSize: '15px' }}></i> Dashboard
                    </NavLink>
                </li>

                <li className="nav-item">
                    <div className="nav-link text-white d-flex justify-content-between align-items-center"
                        style={{ cursor: "pointer" }} onClick={() => toggleDropdown("category")}>
                        <span><i className="fas fa-list me-2"></i>Category Manager</span><i className="bi bi-caret-down-fill"></i>
                    </div>

                    {openDropdown === "category" && (
                        <ul className="ps-3">
                            <li className="list-group-item " style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/category" className="text-white text-decoration-none">
                                    <i className="fas fa-plus me-2 ms-4"></i> Add Category
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/view-category" className="text-white text-decoration-none">
                                    <i className="fas fa-eye me-2 mt-3 ms-4"></i> List Category
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/category-update/:id" className="text-white text-decoration-none">
                                    {/* <i className="fas fa-edit me-2 mt-3 ms-4"></i> Update Category */}
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>


                <li className="nav-item">
                    <div className="nav-link text-white d-flex justify-content-between align-items-center"
                        style={{ cursor: "pointer" }} onClick={() => toggleDropdown("brand")}>
                        <span><i className="fas fa-tags me-2"></i>Brand Manager</span><i className="bi bi-caret-down-fill"></i>
                    </div>

                    {openDropdown === "brand" && (
                        <ul className="ps-3">
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/brand" className="text-white text-decoration-none">
                                    <i className="fas fa-plus me-2 ms-4" ></i> Add Brand
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/view-brand" className="text-white text-decoration-none">
                                    <i className="fas fa-eye me-2 mt-3 ms-4"></i> List Brand
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/update-brand/:id" className="text-white text-decoration-none">
                                    {/* <i className="fas fa-edit me-2 mt-3 ms-4"></i> Update Brand */}
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>

                <li className="nav-item">
                    <div className="nav-link text-white d-flex justify-content-between align-items-center"
                        style={{ cursor: "pointer" }} onClick={() => toggleDropdown("product")}>
                        <span><i className="fas fa-users me-2"></i>Product Manager</span><i className="bi bi-caret-down-fill"></i>
                    </div>

                    {openDropdown === "product" && (
                        <ul className="ps-3">
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/add-product" className="text-white text-decoration-none">
                                    <i className="fas fa-plus me-2 ms-4"></i> Add Product
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/view-product" className="text-white text-decoration-none">
                                    <i className="fas fa-eye me-2 mt-3 ms-4"></i> List Product
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/update-product/:productId" className="text-white text-decoration-none">
                                    {/* <i className="fas fa-edit me-2 mt-3 ms-4"></i> Update Product */}
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>

                <li className="nav-item">
                    <Link to="/admin/pending" className="nav-link text-white ">
                        <i class="fas fa-clock"></i> Pending Product </Link>
                </li>

                <li className="nav-item">
                    <Link to="/admin/approved" className="nav-link text-white ">
                        <i class="fas fa-check-circle"></i> Approved Product </Link>
                </li>
                <li className="nav-item">
                    <Link to="/admin/rejected" className="nav-link text-white ">
                        <i class="fas fa-times-circle"></i> Rejected Product </Link>
                </li>

                <li className="nav-item">
                    <NavLink to="/admin/return" className="nav-link text-white">
                        <i className="fas fa-undo-alt"></i> Return Requests
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/admin/order/delivery" className="nav-link text-white">
                        <i className="fas fa-box"></i> Order Delivery
                    </NavLink>
                </li>

                <li className="nav-item">
                    <div className="nav-link text-white d-flex justify-content-between align-items-center"
                        style={{ cursor: "pointer" }} onClick={() => toggleDropdown("allOrder")}>
                        <span><FaShoppingCart  /> Order Management</span><i className="bi bi-caret-down-fill"></i>
                    </div>

                    {openDropdown === "allOrder" && (
                        <ul className="ps-3">
                            <li className="nav-item">
                                <NavLink to="/admin/orders/all-orders" className="nav-link text-white">
                                    <FaShoppingCart style={{ marginRight: "8px" }} />AllOrder
                                </NavLink>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/orders/pending" className="text-white text-decoration-none">
                                    <i className="fas fa-clock me-2 mt-3 ms-4"></i> OrderPending
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/orders/approved" className="text-white text-decoration-none">
                                    <i className="fas fa-check-circle me-2 mt-3 ms-4"></i> OrderApproved
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/orders/rejected" className="text-white text-decoration-none">
                                    <i className="fas fa-times-circle me-2 mt-3 ms-4"></i> OrderRejected
                                </Link>
                            </li>
                            <li className="list-group-item" style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/admin/orders/delivered" className="text-white text-decoration-none">
                                    <i className="fas fa-times-circle me-2 mt-3 ms-4"></i> OrderDelivered
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>

                <li className="nav-item">
                    <NavLink to="/manager-profile" className="nav-link text-white">
                        <i className="fas fa-user"></i> Manager Profile
                    </NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/" className="nav-link text-white">
                        <i className="fas fa-users"></i> User
                    </NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/login" className="nav-link text-white">
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </NavLink>
                </li>

            </ul>
        </div>
    );
}
export default SideBar;

