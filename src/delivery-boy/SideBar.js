import { NavLink, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";


function SideBar() {

    const location = useLocation();

    const [openDropdown, setOpenDropdown] = useState(null);

    const toggleDropdown = (menuName) => {
        setOpenDropdown((prev) => (prev === menuName ? null : menuName));
    };


    useEffect(() => {
        if (location.pathname.includes("/delivery-boy/all-delivered") ||
            location.pathname.includes("/delivery-boy/all-delivered")
        ) {
            setOpenDropdown("all-delivered");
        } else {
            setOpenDropdown(null);
        }
    }, [location.pathname]);

    return (
        <div className=" text-white " style={{ backgroundColor: " rgba(46, 221, 221, 0.81)", width: "250px", minHeight: "100vh" }}>
            <ul className="nav flex-column">

                <li className="nav-item">
                    <div className="nav-link text-white d-flex justify-content-between align-items-center"
                        style={{ cursor: "pointer" }} onClick={() => toggleDropdown("all-delivered")}>
                        <span><i className="fas fa-box me-2"></i> Order Manager</span><i className="bi bi-caret-down-fill"></i>
                    </div>

                    {openDropdown === "all-delivered" && (
                        <ul className="ps-3">
                            <li className="list-group-item " style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/delivery_boy/all-delivered" className="text-white text-decoration-none">
                                    <i className="fas fa-plus me-2 ms-4"></i>All Delivered Order
                                </Link>
                            </li>
                            <li className="list-group-item " style={{ backgroundColor: "rgba(46, 221, 221, 0.81)" }}>
                                <Link to="/delivery_boy/order-delivereds" className="text-white text-decoration-none">
                                    <i className="fas fa-plus me-2 ms-4"></i>All Delivered Order
                                </Link>
                            </li>

                        </ul>
                    )}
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

