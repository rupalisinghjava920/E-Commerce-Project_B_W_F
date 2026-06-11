// import { Navigate } from "react-router-dom";

// const AdminRoute = ({ children }) => {
//     const user = JSON.parse(localStorage.getItem("user"));

//     console.log("USER IN ADMIN ROUTE:", user); // debug
//      if (!user) {
//         return <Navigate to="/login" />;
//     }

//     if (!user.role || !user.role.includes("ADMIN")) {
//   return <Navigate to="/" />;
// }


//   //  if (!user.role || !user.role.includes("ADMIN")) {
//   //       return <Navigate to="/admin/dashboard" />;
//   //   }
// //   const role = user?.role || user?.authority || "";

// // if (!role.includes("ADMIN")) {
// //   return <Navigate to="/" />;
// // }

// };

// export default AdminRoute;

import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return <Navigate to="/login" />;

    const role = user.role || user.authority || "";

    if (!role.includes("ADMIN")) {
        return <Navigate to="/" />;
    }

    return children;
};

export default AdminRoute;